-- Phase 3: additive profile preferences and private avatar storage ownership.
ALTER TABLE public.user_profiles
  ADD COLUMN IF NOT EXISTS avatar_key text,
  ADD COLUMN IF NOT EXISTS accent_color text NOT NULL DEFAULT '#E53935';

ALTER TABLE public.user_profiles
  ADD CONSTRAINT user_profiles_accent_color_check
  CHECK (accent_color IN (
    '#E53935', '#DC2626', '#F97316', '#F59E0B', '#22C55E', '#10B981',
    '#06B6D4', '#3B82F6', '#A855F7', '#EC4899', '#FFFFFF'
  ));

-- Keep login sync limited to creating a profile. Existing user preferences are
-- never replaced by the identity provider's name or avatar on later sign-ins.
CREATE OR REPLACE FUNCTION public.upsert_user_profile(
  p_user_id text,
  p_name text DEFAULT NULL,
  p_avatar_url text DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF p_user_id IS DISTINCT FROM (SELECT auth.uid())::text THEN
    RAISE EXCEPTION 'Cannot modify another user profile';
  END IF;

  INSERT INTO public.user_profiles (id, display_name, avatar_url)
  VALUES (p_user_id, p_name, p_avatar_url)
  ON CONFLICT (id) DO NOTHING;
END;
$$;

-- Private bucket objects are owner-only. The app stores opaque per-user keys;
-- signed URLs are generated on demand for display.
ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;
GRANT USAGE ON SCHEMA storage TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON storage.objects TO authenticated;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'profile_avatars_owner_select') THEN
    CREATE POLICY profile_avatars_owner_select ON storage.objects FOR SELECT TO authenticated
      USING (bucket_id = (SELECT id FROM storage.buckets WHERE name = 'profile-avatars') AND uploaded_by = (SELECT auth.jwt() ->> 'sub'));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'profile_avatars_owner_insert') THEN
    CREATE POLICY profile_avatars_owner_insert ON storage.objects FOR INSERT TO authenticated
      WITH CHECK (bucket_id = (SELECT id FROM storage.buckets WHERE name = 'profile-avatars') AND uploaded_by = (SELECT auth.jwt() ->> 'sub'));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'profile_avatars_owner_update') THEN
    CREATE POLICY profile_avatars_owner_update ON storage.objects FOR UPDATE TO authenticated
      USING (bucket_id = (SELECT id FROM storage.buckets WHERE name = 'profile-avatars') AND uploaded_by = (SELECT auth.jwt() ->> 'sub'))
      WITH CHECK (bucket_id = (SELECT id FROM storage.buckets WHERE name = 'profile-avatars') AND uploaded_by = (SELECT auth.jwt() ->> 'sub'));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'profile_avatars_owner_delete') THEN
    CREATE POLICY profile_avatars_owner_delete ON storage.objects FOR DELETE TO authenticated
      USING (bucket_id = (SELECT id FROM storage.buckets WHERE name = 'profile-avatars') AND uploaded_by = (SELECT auth.jwt() ->> 'sub'));
  END IF;
END;
$$;
