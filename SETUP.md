# Supabase setup

Install dependencies with `pnpm install`. Use Node.js 22.12 or later. For a new checkout, copy `.env.example` to `.env`. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to the values from the Supabase project. Vite reads both during the build. The Vercel auth functions also read both at runtime.

## Database

The linked application project is `qjaxfdvoopfpfxbuarpr`. The Supabase baseline in `supabase/migrations/` creates the application tables, functions, profile trigger, RLS policies and private avatar bucket. It was applied when importing the InsForge snapshot. The older top-level `migrations/` directory records the source project's history.

For a new Supabase database, apply the baseline with the Supabase CLI:

```sh
pnpm dlx supabase login
pnpm dlx supabase link --project-ref <project-ref>
pnpm dlx supabase db push
```

The local `SUPABASE_DB_PASSWORD` variable is for direct Postgres administration. The frontend and Vercel functions use the publishable key.

## Sign-in

1. In Supabase Authentication, enable Google, Discord and Apple using credentials from each provider's developer console.
2. Register `https://<project-ref>.supabase.co/auth/v1/callback` as the redirect URI with each provider.
3. In Supabase Authentication → URL Configuration, set the Site URL to the deployed origin. Allow `https://<app-domain>/api/auth/callback` and `http://localhost:5173/auth/callback`.

The imported identities retain their provider subject and application user ID. The InsForge project used shared OAuth clients. If configuring a new social client, use a provider account that is linked to the original identity when checking migrated access.

## Run or deploy

Run `pnpm dev` for local development. The browser uses Supabase PKCE and returns to `/auth/callback`.

For Vercel, configure the two public Supabase variables, set `VITE_APP_URL` to the deployed origin, and redeploy. The production OAuth callback stores the session in first-party HttpOnly cookies. The browser gets a short-lived access token from `/api/auth/refresh`. The lesson assessment API also uses the server-only `OPENROUTER_API_KEY`.
