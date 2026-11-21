-- sum(bigint) returns numeric; cast to match the declared bigint result columns.
-- Expose only public learning totals; personal tables retain owner-only RLS.
create or replace function public.get_public_leaderboard(p_limit integer default 100, p_offset integer default 0)
returns table (
  rank_position integer,
  display_name text,
  total_xp bigint,
  completed_lessons bigint,
  total_lessons bigint,
  current_streak integer,
  total_players bigint,
  community_xp bigint,
  community_completed_lessons bigint
)
language plpgsql
stable
security definer
set search_path = pg_catalog, public, auth, pg_temp
as $$
begin
  if auth.uid() is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;

  return query
  with player_stats as (
    select
      profiles.id,
      coalesce(nullif(btrim(profiles.display_name), ''), 'Aprendiz') as display_name,
      coalesce(xp.total_xp, 0)::bigint as total_xp,
      coalesce(lessons.completed_lessons, 0)::bigint as completed_lessons,
      coalesce(lessons.total_lessons, 0)::bigint as total_lessons,
      coalesce(activity.current_streak, 0)::integer as current_streak
    from public.user_profiles as profiles
    left join lateral (
      select sum(log.xp) as total_xp
      from public.xp_log as log
      where log.user_id = profiles.id
    ) as xp on true
    left join lateral (
      select count(*) filter (where topic.status = 'completed') as completed_lessons, count(*) as total_lessons
      from public.topics as topic
      where topic.user_id = profiles.id
    ) as lessons on true
    left join lateral (
      select count(*)::integer as current_streak
      from (
        select days.active_date,
          row_number() over (order by days.active_date desc) - 1 as day_offset
        from public.activity_log as days
        where days.user_id = profiles.id
          and days.active_date >= current_date - 366
          and days.active_date <= current_date
      ) as streak_days
      where streak_days.active_date =
        (case when exists (
          select 1 from public.activity_log as today
          where today.user_id = profiles.id and today.active_date = current_date
        ) then current_date else current_date - 1 end) - streak_days.day_offset::integer
    ) as activity on true
  )
  select ranked.rank_position::integer, ranked.display_name, ranked.total_xp,
    ranked.completed_lessons, ranked.total_lessons, ranked.current_streak, ranked.total_players,
    ranked.community_xp, ranked.community_completed_lessons
  from (
    select row_number() over (order by stats.total_xp desc, stats.completed_lessons desc, stats.display_name) as rank_position,
      stats.display_name, stats.total_xp, stats.completed_lessons, stats.total_lessons, stats.current_streak,
      count(*) over () as total_players,
      sum(stats.total_xp) over ()::bigint as community_xp,
      sum(stats.completed_lessons) over ()::bigint as community_completed_lessons
    from player_stats as stats
  ) as ranked
  order by ranked.rank_position
  limit least(greatest(coalesce(p_limit, 100), 1), 100)
  offset greatest(coalesce(p_offset, 0), 0);
end;
$$;

revoke all on function public.get_public_leaderboard(integer, integer) from public, anon;
grant execute on function public.get_public_leaderboard(integer, integer) to authenticated;
