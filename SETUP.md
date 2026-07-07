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

OAuth callback URL (production server route):

`https://<your-app-domain>/api/auth/callback`

Local development callback (browser SDK):

`http://localhost:5173/auth/callback`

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

Production auth uses InsForge's **SSR cookie pattern** so sessions survive mobile browser refresh:

| Route | Purpose |
|-------|---------|
| `GET /api/auth/oauth/:provider` | Start OAuth |
| `GET /api/auth/callback` | Complete OAuth, set first-party cookies |
| `POST /api/auth/refresh` | Restore session after refresh |
| `POST /api/auth/logout` | Clear session |

The browser client (`createBrowserClient`) reads the access-token cookie and refreshes through the same-origin `/api/auth/refresh` route. This avoids mobile Safari blocking InsForge's cross-origin refresh cookie.

Local development uses the direct browser SDK (`createClient`) with `/auth/callback`.
