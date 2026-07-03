-- ============================================================
-- IT Career Roadmap — Migration 002
-- Supporting tables: resources, notes, jobs, sessions, XP, achievements
-- ============================================================

-- ── Resources ────────────────────────────────────────────────────────────────
create table if not exists public.resources (
  id          text        primary key,
  user_id     text        not null references public.user_profiles(id) on delete cascade,
  title       text        not null,
  url         text        not null,
  category    text        not null
              check (category in ('platforms','youtube','free-labs','documentation','communities')),
  topic_id    text        references public.topics(id) on delete set null,
  tags        jsonb       default '[]',
  favorited   boolean     not null default false,
  completed   boolean     not null default false,
  notes       text        default '',
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

create index if not exists idx_resources_user_id  on public.resources (user_id);
create index if not exists idx_resources_category on public.resources (category);
create index if not exists idx_resources_topic_id on public.resources (topic_id);

-- ── Notes ────────────────────────────────────────────────────────────────────
create table if not exists public.notes (
  id          text        primary key,
  user_id     text        not null references public.user_profiles(id) on delete cascade,
  title       text        not null default '',
  content     text        not null default '',
  tags        jsonb       default '[]',
  pinned      boolean     not null default false,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

create index if not exists idx_notes_user_id on public.notes (user_id);
create index if not exists idx_notes_pinned  on public.notes (pinned);

-- ── Job Applications ─────────────────────────────────────────────────────────
create table if not exists public.job_applications (
  id                text        primary key,
  user_id           text        not null references public.user_profiles(id) on delete cascade,
  company           text        not null,
  position          text        not null,
  salary            text,
  country           text        default '',
  work_mode         text        not null default 'remote'
                                check (work_mode in ('remote','hybrid','office')),
  status            text        not null default 'wishlist'
                                check (status in ('wishlist','applied','interview',
                                                  'technical-interview','offer','accepted','rejected')),
  application_date  date,
  interview_date    date,
  follow_up_date    date,
  notes             text        default '',
  interview_notes   text        default '',
  link              text,
  linkedin_url      text,
  cv_version        text,
  created_at        timestamptz default now(),
  updated_at        timestamptz default now()
);

create index if not exists idx_jobs_user_id on public.job_applications (user_id);
create index if not exists idx_jobs_status  on public.job_applications (status);

-- ── Pomodoro Sessions ────────────────────────────────────────────────────────
create table if not exists public.pomodoro_sessions (
  id                text        primary key,
  user_id           text        not null references public.user_profiles(id) on delete cascade,
  date              date        not null default current_date,
  duration_minutes  integer     not null default 25,
  topic_id          text        references public.topics(id) on delete set null,
  created_at        timestamptz default now()
);

create index if not exists idx_pomodoro_user_id on public.pomodoro_sessions (user_id);
create index if not exists idx_pomodoro_date    on public.pomodoro_sessions (date);

-- ── Activity Log ─────────────────────────────────────────────────────────────
-- One row per user per active day — drives the streak calculation.
create table if not exists public.activity_log (
  id          bigint      primary key generated always as identity,
  user_id     text        not null references public.user_profiles(id) on delete cascade,
  active_date date        not null default current_date,
  created_at  timestamptz default now(),
  unique (user_id, active_date)
);

create index if not exists idx_activity_user_id on public.activity_log (user_id);
create index if not exists idx_activity_date    on public.activity_log (active_date);

-- ── XP Log ───────────────────────────────────────────────────────────────────
-- Append-only ledger so XP history is auditable.
create table if not exists public.xp_log (
  id          bigint      primary key generated always as identity,
  user_id     text        not null references public.user_profiles(id) on delete cascade,
  xp          integer     not null,
  reason      text        not null,   -- e.g. 'topic_completed', 'lab_completed', 'pomodoro'
  entity_id   text,                   -- id of the topic/lab/project/cert that triggered this
  created_at  timestamptz default now()
);

create index if not exists idx_xp_log_user_id on public.xp_log (user_id);

-- ── Achievements ─────────────────────────────────────────────────────────────
create table if not exists public.achievements (
  id          text        primary key,
  user_id     text        not null references public.user_profiles(id) on delete cascade,
  badge_key   text        not null,   -- e.g. 'first_topic', 'streak_7', 'level_5'
  unlocked_at timestamptz default now()
);

create index if not exists idx_achievements_user_id  on public.achievements (user_id);
create index if not exists idx_achievements_badge_key on public.achievements (badge_key);

-- ── Quiz Results ─────────────────────────────────────────────────────────────
create table if not exists public.quiz_results (
  id          bigint      primary key generated always as identity,
  user_id     text        not null references public.user_profiles(id) on delete cascade,
  topic_id    text        not null references public.topics(id) on delete cascade,
  score       integer     not null,   -- number of correct answers
  total       integer     not null,   -- total questions
  answers     jsonb       default '{}',  -- { question_id: selected_index }
  created_at  timestamptz default now()
);

create index if not exists idx_quiz_results_user_id  on public.quiz_results (user_id);
create index if not exists idx_quiz_results_topic_id on public.quiz_results (topic_id);

-- ── RLS for new tables ────────────────────────────────────────────────────────

alter table public.resources          enable row level security;
alter table public.notes              enable row level security;
alter table public.job_applications   enable row level security;
alter table public.pomodoro_sessions  enable row level security;
alter table public.activity_log       enable row level security;
alter table public.xp_log             enable row level security;
alter table public.achievements       enable row level security;
alter table public.quiz_results       enable row level security;

-- resources
create policy "resources_select" on public.resources for select using (user_id = (auth.uid())::text);
create policy "resources_insert" on public.resources for insert with check (user_id = (auth.uid())::text);
create policy "resources_update" on public.resources for update using (user_id = (auth.uid())::text);
create policy "resources_delete" on public.resources for delete using (user_id = (auth.uid())::text);

-- notes
create policy "notes_select" on public.notes for select using (user_id = (auth.uid())::text);
create policy "notes_insert" on public.notes for insert with check (user_id = (auth.uid())::text);
create policy "notes_update" on public.notes for update using (user_id = (auth.uid())::text);
create policy "notes_delete" on public.notes for delete using (user_id = (auth.uid())::text);

-- job_applications
create policy "jobs_select" on public.job_applications for select using (user_id = (auth.uid())::text);
create policy "jobs_insert" on public.job_applications for insert with check (user_id = (auth.uid())::text);
create policy "jobs_update" on public.job_applications for update using (user_id = (auth.uid())::text);
create policy "jobs_delete" on public.job_applications for delete using (user_id = (auth.uid())::text);

-- pomodoro_sessions
create policy "pomodoro_select" on public.pomodoro_sessions for select using (user_id = (auth.uid())::text);
create policy "pomodoro_insert" on public.pomodoro_sessions for insert with check (user_id = (auth.uid())::text);
create policy "pomodoro_delete" on public.pomodoro_sessions for delete using (user_id = (auth.uid())::text);

-- activity_log
create policy "activity_select" on public.activity_log for select using (user_id = (auth.uid())::text);
create policy "activity_insert" on public.activity_log for insert with check (user_id = (auth.uid())::text);

-- xp_log
create policy "xp_select" on public.xp_log for select using (user_id = (auth.uid())::text);
create policy "xp_insert" on public.xp_log for insert with check (user_id = (auth.uid())::text);

-- achievements
create policy "achievements_select" on public.achievements for select using (user_id = (auth.uid())::text);
create policy "achievements_insert" on public.achievements for insert with check (user_id = (auth.uid())::text);

-- quiz_results
create policy "quiz_select" on public.quiz_results for select using (user_id = (auth.uid())::text);
create policy "quiz_insert" on public.quiz_results for insert with check (user_id = (auth.uid())::text);
