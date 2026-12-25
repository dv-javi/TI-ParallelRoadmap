# AGENTS.md

## Supabase backend

Cyber TI RoadMap uses Supabase project `qjaxfdvoopfpfxbuarpr` for Postgres, authentication and avatar storage.

- Use the client in `src/lib/supabase.ts` for user-scoped queries. Keep RLS enabled.
- Put database changes in `supabase/migrations/`. The top-level `migrations/` directory is historical.
- Read the URL and publishable key from the two `NEXT_PUBLIC_SUPABASE_*` variables in `.env`. Keep `SUPABASE_DB_PASSWORD` private and out of Git.
- Store the object path for private avatars and create a signed URL when displaying them.
