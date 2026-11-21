-- Additive placement history. Existing user progress and profiles are untouched.
create table if not exists public.placement_assessments (
  id uuid primary key default gen_random_uuid(),
  user_id text not null references public.user_profiles(id) on delete cascade,
  assessment_version text not null,
  answers jsonb not null,
  domain_scores jsonb not null,
  recommended_level smallint not null check (recommended_level between 0 and 4),
  goal text not null,
  prior_experience text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_placement_assessments_user_created
  on public.placement_assessments (user_id, created_at desc);

alter table public.placement_assessments enable row level security;
drop policy if exists "placement_assessments_owner_select" on public.placement_assessments;
create policy "placement_assessments_owner_select" on public.placement_assessments
  for select using (user_id = (auth.uid())::text);
drop policy if exists "placement_assessments_owner_insert" on public.placement_assessments;
create policy "placement_assessments_owner_insert" on public.placement_assessments
  for insert with check (user_id = (auth.uid())::text);
grant select, insert on public.placement_assessments to authenticated;
