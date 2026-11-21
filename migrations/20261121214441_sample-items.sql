-- Demo table to confirm the backend works end to end. Safe to drop.
CREATE TABLE IF NOT EXISTS public.sample_items (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title       text NOT NULL,
  category    text NOT NULL,
  difficulty  text NOT NULL CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Readable by anyone; no client writes (rows are added with the admin CLI).
ALTER TABLE public.sample_items ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.sample_items FROM anon, authenticated;
GRANT SELECT ON public.sample_items TO anon, authenticated;

DROP POLICY IF EXISTS sample_items_public_read ON public.sample_items;
CREATE POLICY sample_items_public_read ON public.sample_items FOR SELECT TO anon, authenticated USING (true);
