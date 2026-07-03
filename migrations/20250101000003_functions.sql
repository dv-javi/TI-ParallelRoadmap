-- ============================================================
-- IT Career Roadmap — Migration 003
-- Stored functions for stats aggregation and activity logging
-- ============================================================

-- ── upsert_activity_log ───────────────────────────────────────────────────────
-- Inserts today's date for the given user, ignoring duplicates.
-- Call this after any progress action (complete topic, log pomodoro, etc.).
create or replace function public.upsert_activity_log(p_user_id text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.activity_log (user_id, active_date)
  values (p_user_id, current_date)
  on conflict (user_id, active_date) do nothing;
end;
$$;

-- ── upsert_user_profile ───────────────────────────────────────────────────────
-- Creates the user_profiles row on first login if it doesn't exist yet.
create or replace function public.upsert_user_profile(
  p_user_id    text,
  p_name       text    default null,
  p_avatar_url text    default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.user_profiles (id, display_name, avatar_url)
  values (p_user_id, p_name, p_avatar_url)
  on conflict (id) do update
    set display_name = coalesce(excluded.display_name, user_profiles.display_name),
        avatar_url   = coalesce(excluded.avatar_url,   user_profiles.avatar_url),
        updated_at   = now();
end;
$$;

-- ── get_user_stats ────────────────────────────────────────────────────────────
-- Returns a single JSON object with all dashboard statistics for a user.
-- Runs as the calling user so RLS filters naturally apply.
create or replace function public.get_user_stats(p_user_id text)
returns jsonb
language plpgsql
stable
security invoker
set search_path = public
as $$
declare
  v_result jsonb;
  v_current_streak integer := 0;
  v_longest_streak  integer := 0;
  v_date_cursor     date;
  v_prev_date       date;
  v_run             integer := 0;
begin
  -- ── Streak calculation ─────────────────────────────────────────────────────
  -- Walk backwards through the activity log from today (or yesterday grace).
  declare
    v_dates date[];
  begin
    select array_agg(active_date order by active_date desc)
    into v_dates
    from public.activity_log
    where user_id = p_user_id;

    if v_dates is not null then
      -- Current streak: consecutive days ending today or yesterday
      v_date_cursor := v_dates[1];
      if v_date_cursor in (current_date, current_date - 1) then
        v_current_streak := 1;
        for i in 2 .. array_length(v_dates, 1) loop
          if v_dates[i] = v_dates[i-1] - 1 then
            v_current_streak := v_current_streak + 1;
          else
            exit;
          end if;
        end loop;
      end if;

      -- Longest streak: scan entire log
      v_run := 1; v_longest_streak := 1;
      for i in 2 .. array_length(v_dates, 1) loop
        -- Array is DESC so [i-1] > [i]; consecutive when diff = 1
        if v_dates[i-1] - v_dates[i] = 1 then
          v_run := v_run + 1;
          v_longest_streak := greatest(v_longest_streak, v_run);
        else
          v_run := 1;
        end if;
      end loop;
    end if;
  end;

  -- ── Aggregate all stats ────────────────────────────────────────────────────
  select jsonb_build_object(
    'topics_completed',     (select count(*) from public.topics where user_id = p_user_id and status = 'completed'),
    'topics_total',         (select count(*) from public.topics where user_id = p_user_id),
    'labs_completed',       (select count(*) from public.labs   where user_id = p_user_id and status = 'completed'),
    'labs_total',           (select count(*) from public.labs   where user_id = p_user_id),
    'projects_completed',   (select count(*) from public.projects where user_id = p_user_id and status = 'completed'),
    'projects_total',       (select count(*) from public.projects where user_id = p_user_id),
    'certs_obtained',       (select count(*) from public.certifications where user_id = p_user_id and status = 'passed'),
    'certs_total',          (select count(*) from public.certifications where user_id = p_user_id),
    'pomodoro_minutes_total', (select coalesce(sum(duration_minutes), 0) from public.pomodoro_sessions where user_id = p_user_id),
    'pomodoro_minutes_this_month', (
      select coalesce(sum(duration_minutes), 0)
      from public.pomodoro_sessions
      where user_id = p_user_id
        and date_trunc('month', date) = date_trunc('month', current_date)
    ),
    'hours_studied_this_month', (
      select coalesce(sum(t.estimated_hours), 0)
      from public.topics t
      where t.user_id = p_user_id
        and t.status = 'completed'
        and date_trunc('month', t.completed_at) = date_trunc('month', current_date)
    ),
    'applications_this_month', (
      select count(*)
      from public.job_applications
      where user_id = p_user_id
        and date_trunc('month', application_date) = date_trunc('month', current_date)
    ),
    'total_xp',           (select coalesce(sum(xp), 0) from public.xp_log where user_id = p_user_id),
    'current_streak',     v_current_streak,
    'longest_streak',     v_longest_streak
  )
  into v_result;

  return v_result;
end;
$$;

-- ── log_xp ────────────────────────────────────────────────────────────────────
-- Append an XP entry and log today's activity in one call.
create or replace function public.log_xp(
  p_user_id  text,
  p_xp       integer,
  p_reason   text,
  p_entity_id text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.xp_log (user_id, xp, reason, entity_id)
  values (p_user_id, p_xp, p_reason, p_entity_id);

  perform public.upsert_activity_log(p_user_id);
end;
$$;

-- ── Grants (PostgREST / InsForge authenticated role) ─────────────────────────
grant usage on schema public to authenticated, anon;

grant execute on function public.upsert_activity_log(text) to authenticated;
grant execute on function public.upsert_user_profile(text, text, text) to authenticated;
grant execute on function public.get_user_stats(text) to authenticated;
grant execute on function public.log_xp(text, integer, text, text) to authenticated;

grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;
