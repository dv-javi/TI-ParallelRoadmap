# Quick Setup Guide

## 1. Install dependencies
```bash
npm install
```

## 2. Create .env.local
```bash
cp .env.example .env.local
# Fill in VITE_INSFORGE_URL, VITE_INSFORGE_ANON_KEY, and VITE_APP_URL
```

Set `VITE_APP_URL` to your deployed origin (for example `https://ti-parallel-roadmap.vercel.app`).

Add the same variables to your Vercel project settings for production builds.

## 3. Run migrations (requires @insforge/cli)
```bash
npx @insforge/cli db migrations up --all
```

## 4. Configure auth redirect URLs in InsForge
Apply the project auth config (includes production callback URL):

```bash
npx @insforge/cli config apply
```

OAuth callback URL (browser SDK):

`https://<your-app-domain>/auth/callback`

## 5. Configure OAuth providers in InsForge Dashboard
- Authentication → Providers → Enable **Google** and **Apple**
- In each provider console, set the OAuth redirect URI to the InsForge backend callback shown in the dashboard (not your app URL)

## 6. Start dev server
```bash
npm run dev
```

## First login
Sign in with Google or Apple. The app automatically seeds your 62 topics,
8 labs, 10 projects, 8 certifications, and 22 resources into InsForge.
Every stat starts at zero and updates in real time as you make progress.

## Authentication architecture

This Vite SPA uses the **official InsForge browser SDK** (`createClient` from `@insforge/sdk`):

- OAuth starts with `insforge.auth.signInWithOAuth()`
- OAuth completes on `/auth/callback` (SDK auto-detects `insforge_code`)
- Sessions rehydrate on refresh via `insforge.auth.getCurrentUser()` and the httpOnly refresh cookie
- No custom Vercel serverless auth routes are required
