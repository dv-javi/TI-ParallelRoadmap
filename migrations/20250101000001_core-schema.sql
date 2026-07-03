-- ============================================================
-- IT Career Roadmap — Migration 001
-- Core schema: user progress, topics, labs, projects, certs
-- Applied via: npx @insforge/cli db migrations up --all
-- ============================================================

-- ── User profiles ────────────────────────────────────────────────────────────
-- Extended profile data beyond what InsForge auth stores natively.
create table if not exists public.user_profiles (
  id              text        primary key,       -- matches InsForge auth user id
  display_name    text,
  avatar_url      text,
  goal            text        default 'Land an IT Support L1 role',
  roadmap_stage   integer     default 0,          -- 0–4 career stage index
  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);

create index if not exists idx_user_profiles_id on public.user_profiles (id);

-- ── Topics ───────────────────────────────────────────────────────────────────
create table if not exists public.topics (
  id                  text        primary key,
  user_id             text        not null references public.user_profiles(id) on delete cascade,
  title               text        not null,
  category            text        not null,
  difficulty          text        not null check (difficulty in ('beginner','intermediate','advanced')),
  priority            text        not null check (priority in ('low','medium','high')),
  estimated_hours     numeric     not null default 1,
  real_hours          numeric     not null default 0,
  status              text        not null default 'not-started'
                                  check (status in ('not-started','in-progress','completed')),
  started_at          date,
  completed_at        date,
  notes               text        default '',
  overview            text        default '',
  theory              text        default '',
  concepts            jsonb       default '[]',
  commands            jsonb       default '[]',
  real_examples       jsonb       default '[]',
  interview_questions jsonb       default '[]',
  best_practices      jsonb       default '[]',
  common_mistakes     jsonb       default '[]',
  checklist           jsonb       default '[]',
  quiz                jsonb       default '[]',
  related_topic_ids   jsonb       default '[]',
  related_project_ids jsonb       default '[]',
  related_cert_ids    jsonb       default '[]',
  created_at          timestamptz default now(),
  updated_at          timestamptz default now()
);

create index if not exists idx_topics_user_id   on public.topics (user_id);
create index if not exists idx_topics_category  on public.topics (category);
create index if not exists idx_topics_status    on public.topics (status);

-- ── Labs ─────────────────────────────────────────────────────────────────────
create table if not exists public.labs (
  id              text        primary key,
  user_id         text        not null references public.user_profiles(id) on delete cascade,
  name            text        not null,
  technology      text        not null,
  difficulty      text        not null check (difficulty in ('beginner','intermediate','advanced')),
  estimated_hours numeric     not null default 1,
  status          text        not null default 'not-started'
                              check (status in ('not-started','in-progress','completed')),
  completed_at    date,
  notes           text        default '',
  project_id      text,
  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);

create index if not exists idx_labs_user_id on public.labs (user_id);
create index if not exists idx_labs_status  on public.labs (status);

-- ── Projects ─────────────────────────────────────────────────────────────────
create table if not exists public.projects (
  id              text        primary key,
  user_id         text        not null references public.user_profiles(id) on delete cascade,
  name            text        not null,
  description     text        default '',
  github_url      text,
  technologies    jsonb       default '[]',
  difficulty      text        not null check (difficulty in ('beginner','intermediate','advanced')),
  hours           numeric     not null default 0,
  status          text        not null default 'not-started'
                              check (status in ('not-started','in-progress','completed')),
  notes           text        default '',
  topic_ids       jsonb       default '[]',
  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);

create index if not exists idx_projects_user_id on public.projects (user_id);
create index if not exists idx_projects_status  on public.projects (status);

-- ── Certifications ───────────────────────────────────────────────────────────
create table if not exists public.certifications (
  id                    text        primary key,
  user_id               text        not null references public.user_profiles(id) on delete cascade,
  name                  text        not null,
  provider              text        not null,
  status                text        not null default 'not-started'
                                    check (status in ('not-started','studying','scheduled','passed')),
  progress              integer     not null default 0 check (progress between 0 and 100),
  estimated_study_hours integer     not null default 0,
  target_date           date,
  notes                 text        default '',
  topic_ids             jsonb       default '[]',
  created_at            timestamptz default now(),
  updated_at            timestamptz default now()
);

create index if not exists idx_certifications_user_id on public.certifications (user_id);
create index if not exists idx_certifications_status  on public.certifications (status);

-- ── Row Level Security ────────────────────────────────────────────────────────
-- Each user can only read and write their own rows.

alter table public.user_profiles  enable row level security;
alter table public.topics         enable row level security;
alter table public.labs           enable row level security;
alter table public.projects       enable row level security;
alter table public.certifications enable row level security;

-- user_profiles: owner access only
create policy "user_profiles_select" on public.user_profiles
  for select using (id = (auth.uid())::text);
create policy "user_profiles_insert" on public.user_profiles
  for insert with check (id = (auth.uid())::text);
create policy "user_profiles_update" on public.user_profiles
  for update using (id = (auth.uid())::text);
create policy "user_profiles_delete" on public.user_profiles
  for delete using (id = (auth.uid())::text);

-- topics
create policy "topics_select" on public.topics
  for select using (user_id = (auth.uid())::text);
create policy "topics_insert" on public.topics
  for insert with check (user_id = (auth.uid())::text);
create policy "topics_update" on public.topics
  for update using (user_id = (auth.uid())::text);
create policy "topics_delete" on public.topics
  for delete using (user_id = (auth.uid())::text);

-- labs
create policy "labs_select" on public.labs
  for select using (user_id = (auth.uid())::text);
create policy "labs_insert" on public.labs
  for insert with check (user_id = (auth.uid())::text);
create policy "labs_update" on public.labs
  for update using (user_id = (auth.uid())::text);
create policy "labs_delete" on public.labs
  for delete using (user_id = (auth.uid())::text);

-- projects
create policy "projects_select" on public.projects
  for select using (user_id = (auth.uid())::text);
create policy "projects_insert" on public.projects
  for insert with check (user_id = (auth.uid())::text);
create policy "projects_update" on public.projects
  for update using (user_id = (auth.uid())::text);
create policy "projects_delete" on public.projects
  for delete using (user_id = (auth.uid())::text);

-- certifications
create policy "certifications_select" on public.certifications
  for select using (user_id = (auth.uid())::text);
create policy "certifications_insert" on public.certifications
  for insert with check (user_id = (auth.uid())::text);
create policy "certifications_update" on public.certifications
  for update using (user_id = (auth.uid())::text);
create policy "certifications_delete" on public.certifications
  for delete using (user_id = (auth.uid())::text);
