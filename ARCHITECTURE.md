# IT Career Roadmap — Architecture Documentation

**Version 3.0.0 — Supabase Edition**

---

## Overview

A personal learning dashboard backed by **Supabase** (PostgreSQL with row-level security, OAuth, and a typed SDK). Every stat, chart, and progress value is read from the database in real time. Nothing is hardcoded.

```
Browser (React 19 + Vite)
  │
  ├── React Query  ←→  Supabase SDK  ←→  Supabase API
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
| Backend | Supabase (`@supabase/supabase-js`) |
| Server state | React Query (`@tanstack/react-query`) |
| UI state | Zustand (no `persist` for data) |
| Animation | Framer Motion |
| Charts | Recharts |
| Tables | TanStack Table v8 |
| Forms | React Hook Form + Zod |
| Icons | Lucide + react-icons |

---

## Database Schema

The 15 application tables in `public` have RLS enabled. Personal progress rows reference `user_profiles(id)` and are scoped to the signed-in user. Sample items are publicly readable, and authenticated users can read lesson assessment banks.

```
user_profiles          — extended profile (display_name, avatar_url, roadmap_stage)
topics                 — 62 learning topics with full content (jsonb fields for concepts, quiz…)
labs                   — hands-on labs
projects               — portfolio projects
certifications         — 8 certification paths
resources              — documentation, YouTube, free labs, communities
notes                  — personal markdown notes
placement_assessments  — learner placement results
lesson_assessment_banks — shared lesson questions
sample_items           — public sample records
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

Production starts OAuth on `/api/auth/oauth/:provider`. Supabase Auth redirects the learner to the provider and back to `/api/auth/callback`, where the server exchanges the PKCE code for a session in an HttpOnly cookie. The browser requests an access token from `/api/auth/refresh` to read and write under the learner's RLS policies. Local development uses the Supabase browser SDK and `/auth/callback`.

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
      supabase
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
      // 1. Update Supabase
      await supabase.from('topics').update({ status }).eq('id', id)
      // 2. Award XP if completing
      if (status === 'completed')
        await supabase.rpc('log_xp', { p_xp: 20, p_reason: 'topic_completed' })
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

When a user signs in for the first time their Supabase database is empty. `useFirstRunSeeder()` (called inside the authenticated app shell) checks `topics` count; if zero it bulk-inserts all 62 topics, 8 labs, 10 projects, 8 certifications, and 22 resources.

```typescript
// src/lib/first-run-seeder.ts
async function seed(userId: string, qc: QueryClient) {
  const { data } = await supabase.from('topics')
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
│   ├── supabase.ts          ← singleton Supabase client
│   ├── auth.tsx             ← AuthProvider, useAuth, AuthGuard, GuestGuard
│   ├── data-hooks.ts        ← React Query hooks for all 12 tables
│   └── first-run-seeder.ts  ← seeds Supabase on first login
│
├── store/
│   └── useUIStore.ts        ← Zustand (sidebar UI prefs only, persisted to localStorage)
│
├── pages/
│   ├── Login.tsx            ← Google + Apple OAuth buttons
│   ├── AuthCallback.tsx     ← PKCE code exchange → redirect home
│   ├── Profile.tsx          ← avatar, display name, XP, stats
│   └── … (11 feature pages, all reading from Supabase)
│
└── supabase/migrations/
    └── 20261209000000_roadmap.sql           ← application baseline
```

---

## Deployment Guide

See [SETUP.md](SETUP.md) for Supabase migrations, provider credentials, redirect URLs and Vercel configuration.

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

**Import**: Settings → Import Backup reads a JSON file and upserts all rows back into Supabase using the current user's ID. Works across accounts — you can restore progress to a new sign-in.

**Cross-device sync**: Because the data lives in Supabase (not localStorage), signing in on a new device automatically shows all your progress. No manual sync step needed.

---

## Security Model

Personal records are scoped to the authenticated user through RLS. The leaderboard exposes aggregate statistics through an authenticated RPC. Uploaded avatars are private and displayed using signed URLs. The database password is used for administration. Vercel stores production sessions in HttpOnly cookies, and the browser holds its short-lived access token in memory.
