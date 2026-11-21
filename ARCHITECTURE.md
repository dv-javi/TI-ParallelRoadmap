# IT Career Roadmap — Architecture Documentation

**Version 3.0.0 — InsForge Edition**

---

## Overview

A personal learning dashboard backed by **InsForge** (PostgreSQL with row-level security, OAuth, and a typed SDK). Every stat, chart, and progress value is read from the database in real time. Nothing is hardcoded.

```
Browser (React 19 + Vite)
  │
  ├── React Query  ←→  InsForge SDK  ←→  InsForge API
  │       │                                    │
  │   cache/optimistic                  PostgreSQL (RLS)
  │
  ├── Zustand (UI only: sidebar state, no data)
  └── localStorage (UI prefs only: sidebar collapsed)
```

---

## Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript + Vite |
| Styling | Tailwind CSS v4 (CSS-first theme tokens) |
| Backend | InsForge v1.4.3 (`@insforge/sdk`) |
| Server state | React Query (`@tanstack/react-query`) |
| UI state | Zustand (no `persist` for data) |
| Animation | Framer Motion |
| Charts | Recharts |
| Tables | TanStack Table v8 |
| Forms | React Hook Form + Zod |
| Icons | Lucide + react-icons |

---

## Database Schema

16 tables in `public` schema. All tables have `user_id text` foreign-keyed to `user_profiles(id)` with `on delete cascade`. Every table has RLS enabled with owner-only policies (`user_id = auth.uid()`).

```
user_profiles          — extended profile (display_name, avatar_url, roadmap_stage)
topics                 — 62 learning topics with full content (jsonb fields for concepts, quiz…)
labs                   — hands-on labs
projects               — portfolio projects
certifications         — 8 certification paths
resources              — documentation, YouTube, free labs, communities
notes                  — personal markdown notes
job_applications       — legacy table retained to preserve existing records; no active UI
pomodoro_sessions      — focus timer sessions (date, duration_minutes, topic_id)
activity_log           — one row per active day → drives streak calculation
xp_log                 — append-only XP ledger (reason, entity_id)
achievements           — unlocked badge keys
quiz_results           — per-topic quiz scores
```

### Key design decisions

**jsonb for arrays** (`concepts`, `commands`, `quiz`, `checklist`…) — content fields that vary in structure per topic are stored as jsonb rather than normalised child tables. This keeps topic reads to a single query per page while still allowing Postgres-level filtering.

**Append-only XP log** — XP is never stored as a running total on the profile. The dashboard calls `sum(xp)` from `xp_log` so the full history is always auditable and never goes out of sync.

**`activity_log` unique constraint** — `unique(user_id, active_date)` means the streak upsert is an idempotent `on conflict do nothing`, safe to call on every mutation.

---

## Stored Functions

| Function | Purpose |
|---|---|
| `upsert_activity_log(p_user_id)` | Inserts today's date, ignores duplicate. Called after every progress action. |
| `upsert_user_profile(p_user_id, p_name, p_avatar_url)` | Creates/updates profile on login. |
| `get_user_stats(p_user_id)` | Returns all dashboard stats as a single JSON object in one round-trip. |
| `log_xp(p_user_id, p_xp, p_reason, p_entity_id)` | Appends XP entry + logs activity atomically. |

---

## Authentication Flow

```
User clicks "Sign in with Google"
  → insforge.auth.signInWithOAuth('google', { redirectTo: '/auth/callback' })
  → Browser redirects to Google
  → Google redirects to InsForge backend
  → InsForge backend sets httpOnly refresh cookie, redirects to /auth/callback
  → AuthCallback calls refreshUser()
  → refreshUser() calls insforge.auth.getCurrentUser()
  → upsert_user_profile RPC creates the profile row if it doesn't exist
  → User lands on Dashboard
```

The SDK manages token refresh automatically via the httpOnly cookie. The React app never handles raw JWT strings.

---

## Data Flow

### Reading data (React Query)

```typescript
// src/lib/data-hooks.ts
export function useTopics() {
  const userId = useUid()                          // from useAuth()
  return useQuery({
    queryKey: qk.topics(userId),                   // ['topics', userId]
    queryFn: () =>
      insforge.database
        .from('topics')
        .select()
        .eq('user_id', userId)                     // RLS enforces this too
        .order('created_at'),
  })
}
```

### Writing data (mutations with optimistic cache invalidation)

```typescript
export function useSetTopicStatus() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, status }) => {
      // 1. Update InsForge
      await insforge.database.from('topics').update({ status }).eq('id', id)
      // 2. Award XP if completing
      if (status === 'completed')
        await insforge.database.rpc('log_xp', { p_xp: 20, p_reason: 'topic_completed' })
    },
    onSuccess: () => {
      // 3. Invalidate → React Query refetches → UI updates
      qc.invalidateQueries({ queryKey: qk.topics(userId) })
      qc.invalidateQueries({ queryKey: qk.stats(userId) })
    },
  })
}
```

### First-run seeding

When a user signs in for the first time their InsForge database is empty. `useFirstRunSeeder()` (called inside the authenticated app shell) checks `topics` count; if zero it bulk-inserts all 62 topics, 8 labs, 10 projects, 8 certifications, and 22 resources.

```typescript
// src/lib/first-run-seeder.ts
async function seed(userId: string, qc: QueryClient) {
  const { data } = await insforge.database.from('topics')
    .select('id').eq('user_id', userId).limit(1)
  if (data?.length > 0) return          // Already seeded
  // Bulk insert in batches of 20 …
}
```

---

## File Structure

```
src/
├── lib/
│   ├── insforge.ts          ← singleton InsForge client
│   ├── auth.tsx             ← AuthProvider, useAuth, AuthGuard, GuestGuard
│   ├── data-hooks.ts        ← React Query hooks for all 12 tables
│   └── first-run-seeder.ts  ← seeds InsForge on first login
│
├── store/
│   └── useUIStore.ts        ← Zustand (sidebar UI prefs only, persisted to localStorage)
│
├── pages/
│   ├── Login.tsx            ← Google + Apple OAuth buttons
│   ├── AuthCallback.tsx     ← PKCE code exchange → redirect home
│   ├── Profile.tsx          ← avatar, display name, XP, stats
│   └── … (11 feature pages, all reading from InsForge)
│
└── migrations/
    ├── 20250101000001_core-schema.sql       ← users, topics, labs, projects, certs
    ├── 20250101000002_supporting-tables.sql ← resources, notes, jobs, sessions, XP…
    └── 20250101000003_functions.sql         ← stats RPC, XP log, activity log
```

---

## Deployment Guide

### 1. Create an InsForge project

1. Go to [insforge.dev](https://insforge.dev) → New Project
2. Copy the **Project URL** and **Anon Key** from Settings → API Keys

### 2. Run migrations

```bash
# Install the CLI
npm install -g @insforge/cli

# Link to your project
npx @insforge/cli login
npx @insforge/cli link --project-ref your-project-ref

# Apply all migrations
npx @insforge/cli db migrations up --all
```

### 3. Configure OAuth providers

In the InsForge dashboard → Authentication → Providers:
- Enable **Google** → add your OAuth 2.0 Client ID + Secret from Google Cloud Console
- Enable **Apple** → add your Service ID + Key from Apple Developer

In Authentication → URL Configuration:
- **Site URL**: `https://your-domain.com`
- **Allowed Redirect URLs**: `https://your-domain.com/auth/callback`, `http://localhost:5173/auth/callback`

### 4. Set environment variables

```bash
# .env.local (never commit this file)
VITE_INSFORGE_URL=https://your-project.us-east.insforge.app
VITE_INSFORGE_ANON_KEY=anon_your_key_here
VITE_APP_URL=https://your-domain.com
```

### 5. Deploy

```bash
npm run build          # outputs to /dist
# Deploy /dist to Vercel, Netlify, Cloudflare Pages, or any static host
```

On Vercel: add the three `VITE_*` environment variables in Project → Settings → Environment Variables.

---

## XP System

| Action | XP |
|---|---|
| Complete topic | +20 |
| Complete lab | +35 |
| Complete project | +80 |
| Pass certification | +250 |
| Finish Pomodoro session | +1 |

**Level formula**: Level 1 starts at 0 XP. Each level requires 150 + (level × 30) XP more than the previous. All XP is read from `sum(xp_log.xp)` — never stored as a running total.

---

## Backup & Restore

**Export**: Settings → Export Backup downloads a JSON file containing all rows from all tables for the current user. The file is versioned (`"version": 3`).

**Import**: Settings → Import Backup reads a JSON file and upserts all rows back into InsForge using the current user's ID. Works across accounts — you can restore progress to a new sign-in.

**Cross-device sync**: Because the data lives in InsForge (not localStorage), signing in on a new device automatically shows all your progress. No manual sync step needed.

---

## Security Model

- **RLS on every table**: every policy checks `user_id = auth.uid()`. Even if someone gets the anon key, they can only read and write their own rows.
- **No secrets in the browser**: only the anon key is in the frontend bundle. Server-side operations use the service role key (only in migrations and stored functions with `security definer`).
- **httpOnly cookie for refresh tokens**: the InsForge SDK stores the refresh token in an httpOnly cookie, not localStorage, protecting it from XSS.
