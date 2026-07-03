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

Also add the same three variables to your Vercel project settings so the `/api/auth/*` server routes can talk to InsForge in production.

## 3. Run migrations (requires @insforge/cli)
```bash
npx @insforge/cli db migrations up --all
```

## 4. Configure auth redirect URLs in InsForge
Apply the project auth config (includes production callback URL):

```bash
npx @insforge/cli config apply
```

Production OAuth callback (server route):

`https://<your-app-domain>/api/auth/callback`

Local development callback (browser SDK):

`http://localhost:5173/auth/callback`

## 5. Configure Google OAuth in InsForge Dashboard
- Authentication → Providers → Enable **Google**
- In Google Cloud Console, set the OAuth redirect URI to:
  `https://<your-insforge-project>.insforge.app/api/auth/oauth/google/callback`

## 6. Configure Apple Sign In (optional — not enabled yet)

InsForge metadata currently lists only `google` (and optionally `github`). Apple is **not enabled** on the backend until an admin completes provider setup.

When you are ready to enable Apple, configure **all** of the following in the InsForge dashboard:

1. **Authentication → Providers → Apple**
   - Services ID (Client ID)
   - Team ID
   - Key ID
   - Private key (.p8 contents)
2. **Apple Developer portal**
   - Register the Services ID
   - Enable “Sign in with Apple”
   - Add the InsForge callback URL shown in the dashboard
   - Create and download a Sign in with Apple key
3. **InsForge allowed redirect URLs**
   - Include `https://<your-app-domain>/api/auth/callback`
4. Re-deploy the frontend after setting `VITE_APP_URL`

The login page reads enabled providers from InsForge at runtime. The Apple button stays disabled until `apple` appears in `oAuthProviders`.

## 7. Start dev server
```bash
npm run dev
```

For full production-parity auth locally (same-origin cookies + `/api/auth/*` routes), use:

```bash
npx vercel dev
```

## First login
Sign in with Google. The app automatically seeds your 62 topics,
8 labs, 10 projects, 8 certifications, and 22 resources into InsForge.
Every stat starts at zero and updates in real time as you make progress.

## Production session persistence

Production auth stores InsForge tokens in **first-party cookies** on your app domain via Vercel API routes:

| Route | Purpose |
|-------|---------|
| `GET /api/auth/oauth/:provider` | Start OAuth |
| `GET /api/auth/callback` | Complete OAuth, set cookies |
| `POST /api/auth/refresh` | Restore session after refresh |
| `POST /api/auth/logout` | Clear session |

This avoids mobile Safari losing sessions when third-party InsForge cookies are blocked on page reload.
