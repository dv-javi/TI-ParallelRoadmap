# IT Career Roadmap

A personal, interactive dashboard for tracking the journey from **Web Developer → IT Support → System Administrator → Cloud Engineer → DevOps Engineer**. Built as a long-term daily-use tool with cloud sync via Supabase.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · Radix UI primitives · Framer Motion · Recharts · TanStack Table · React Hook Form + Zod · TanStack Query · Zustand (UI prefs only) · Supabase (PostgreSQL + OAuth)

## Getting started

### Prerequisites

- Node.js 22.12+
- [pnpm](https://pnpm.io/) (recommended) or npm
- A [Supabase](https://supabase.com) project with OAuth configured

### Installation

```bash
pnpm install
cp .env.example .env
# Fill in NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, and VITE_APP_URL
pnpm dev
```

Open the printed local URL (default `http://localhost:5173`).

### Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start Vite dev server |
| `pnpm build` | Type-check + production build → `dist/` |
| `pnpm preview` | Preview the production build locally |
| `pnpm lint` | Run oxlint |

## Environment variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key |
| `VITE_APP_URL` | OAuth redirect base (must match Supabase allowed URLs) |

## Architecture

```
src/
  components/
    ui/         Radix-based primitives (Button, Card, Dialog, …)
    layout/     AppShell, Sidebar, Topbar, CommandPalette (⌘K)
    dashboard/  Dashboard widgets (StatCard, charts, CareerPathRail, …)
    shared/     ErrorBoundary, PageLoader, badges
  features/     Feature-specific components (Learning Tracker table, filters)
  pages/        One file per route
  data/         Seed data — 62 topics, labs, projects, certifications, resources
  types/        Shared TypeScript types
  store/        useUIStore — sidebar/mobile nav preferences (localStorage)
  hooks/        useDocumentTitle and other shared hooks
  lib/          Auth, Supabase client, React Query hooks, stats helpers
```

**Server state** lives in Supabase and is accessed via React Query hooks in `src/lib/data-hooks.ts`.

**Client state** (sidebar collapsed, mobile nav) uses Zustand (`useUIStore`) persisted to `localStorage`.

**Design tokens** live in `src/index.css` under `@theme` (Tailwind v4 CSS-first config).

See `ARCHITECTURE.md` for the full Supabase schema and data flow.

## Deploying to Vercel

1. Push the repo to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Set environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `VITE_APP_URL` = your production URL).
4. Allow the production `/api/auth/callback` URL in Supabase Auth. See [SETUP.md](SETUP.md) for provider configuration.
5. Update `public/sitemap.xml` and `public/robots.txt` with your production domain if different from the default.
6. Deploy — `vercel.json` handles SPA routing automatically.

## Features

- Dashboard with stats, career path rail, charts, and upcoming topics
- Learning Tracker — 62 topics with filters, sorting, and detail pages (theory, quiz, checklist)
- Learning Paths — structured computer-science and cybersecurity tracks with placement guidance, module progress, curated resources, and certification preparation
- Labs, Projects, Certifications with CRUD and progress tracking
- Pomodoro Planner with session logging
- Job application pipeline tracker
- Resources library with favorites
- Notes with pins, tags, and search
- Settings — export/import backup, reset progress, keyboard shortcuts
- Profile with XP/level gamification
- ⌘K command palette for global search
- Cross-device sync via Supabase PostgreSQL + RLS

## License

Private — personal use.
