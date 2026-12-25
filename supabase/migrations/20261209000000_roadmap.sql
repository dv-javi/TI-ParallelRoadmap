-- Application schema from the InsForge snapshot. Supabase manages auth and storage.

CREATE FUNCTION public.get_public_leaderboard(p_limit integer DEFAULT 100, p_offset integer DEFAULT 0) RETURNS TABLE(rank_position integer, display_name text, total_xp bigint, completed_lessons bigint, total_lessons bigint, current_streak integer, total_players bigint, community_xp bigint, community_completed_lessons bigint)
    LANGUAGE plpgsql STABLE SECURITY DEFINER
    SET search_path TO 'pg_catalog', 'public', 'auth', 'pg_temp'
    AS $$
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

CREATE FUNCTION public.get_user_stats(p_user_id text) RETURNS jsonb
    LANGUAGE plpgsql STABLE
    SET search_path TO 'public'
    AS $$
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
    'applications_this_month', 0,
    'total_xp',           (select coalesce(sum(xp), 0) from public.xp_log where user_id = p_user_id),
    'current_streak',     v_current_streak,
    'longest_streak',     v_longest_streak
  )
  into v_result;

  return v_result;
end;
$$;

CREATE FUNCTION public.log_xp(p_user_id text, p_xp integer, p_reason text, p_entity_id text DEFAULT NULL::text) RETURNS void
    LANGUAGE plpgsql
    SET search_path TO 'public'
    AS $$
begin
  insert into public.xp_log (user_id, xp, reason, entity_id)
  values (p_user_id, p_xp, p_reason, p_entity_id);

  perform public.upsert_activity_log(p_user_id);
end;
$$;

CREATE FUNCTION public.upsert_activity_log(p_user_id text) RETURNS void
    LANGUAGE plpgsql
    SET search_path TO 'public'
    AS $$
begin
  insert into public.activity_log (user_id, active_date)
  values (p_user_id, current_date)
  on conflict (user_id, active_date) do nothing;
end;
$$;

CREATE FUNCTION public.upsert_user_profile(p_user_id text, p_name text DEFAULT NULL::text, p_avatar_url text DEFAULT NULL::text) RETURNS void
    LANGUAGE plpgsql
    SET search_path TO 'public'
    AS $$
BEGIN
  IF p_user_id IS DISTINCT FROM (SELECT auth.uid())::text THEN
    RAISE EXCEPTION 'Cannot modify another user profile';
  END IF;

  INSERT INTO public.user_profiles (id, display_name, avatar_url)
  VALUES (p_user_id, p_name, p_avatar_url)
  ON CONFLICT (id) DO NOTHING;
END;
$$;

CREATE TABLE public.achievements (
    id text NOT NULL,
    user_id text NOT NULL,
    badge_key text NOT NULL,
    unlocked_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.activity_log (
    id bigint NOT NULL,
    user_id text NOT NULL,
    active_date date DEFAULT CURRENT_DATE NOT NULL,
    created_at timestamp with time zone DEFAULT now()
);

ALTER TABLE public.activity_log ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.activity_log_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

CREATE TABLE public.certifications (
    id text NOT NULL,
    user_id text NOT NULL,
    name text NOT NULL,
    provider text NOT NULL,
    status text DEFAULT 'not-started'::text NOT NULL,
    progress integer DEFAULT 0 NOT NULL,
    estimated_study_hours integer DEFAULT 0 NOT NULL,
    target_date date,
    notes text DEFAULT ''::text,
    topic_ids jsonb DEFAULT '[]'::jsonb,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    CONSTRAINT certifications_progress_check CHECK (((progress >= 0) AND (progress <= 100))),
    CONSTRAINT certifications_status_check CHECK ((status = ANY (ARRAY['not-started'::text, 'studying'::text, 'scheduled'::text, 'passed'::text])))
);

CREATE TABLE public.labs (
    id text NOT NULL,
    user_id text NOT NULL,
    name text NOT NULL,
    technology text NOT NULL,
    difficulty text NOT NULL,
    estimated_hours numeric DEFAULT 1 NOT NULL,
    status text DEFAULT 'not-started'::text NOT NULL,
    completed_at date,
    notes text DEFAULT ''::text,
    project_id text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    CONSTRAINT labs_difficulty_check CHECK ((difficulty = ANY (ARRAY['beginner'::text, 'intermediate'::text, 'advanced'::text]))),
    CONSTRAINT labs_status_check CHECK ((status = ANY (ARRAY['not-started'::text, 'in-progress'::text, 'completed'::text])))
);

CREATE TABLE public.lesson_assessment_banks (
    topic_id text NOT NULL,
    language text NOT NULL,
    questions jsonb NOT NULL,
    content_version integer DEFAULT 1 NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT lesson_assessment_banks_language_check CHECK ((language = ANY (ARRAY['en'::text, 'es'::text]))),
    CONSTRAINT lesson_assessment_banks_questions_array CHECK (
CASE
    WHEN (jsonb_typeof(questions) = 'array'::text) THEN ((jsonb_array_length(questions) >= 10) AND (jsonb_array_length(questions) <= 15))
    ELSE false
END)
);

CREATE TABLE public.notes (
    id text NOT NULL,
    user_id text NOT NULL,
    title text DEFAULT ''::text NOT NULL,
    content text DEFAULT ''::text NOT NULL,
    tags jsonb DEFAULT '[]'::jsonb,
    pinned boolean DEFAULT false NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.placement_assessments (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id text NOT NULL,
    assessment_version text NOT NULL,
    answers jsonb NOT NULL,
    domain_scores jsonb NOT NULL,
    recommended_level smallint NOT NULL,
    goal text NOT NULL,
    prior_experience text DEFAULT ''::text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT placement_assessments_recommended_level_check CHECK (((recommended_level >= 0) AND (recommended_level <= 4)))
);

CREATE TABLE public.pomodoro_sessions (
    id text NOT NULL,
    user_id text NOT NULL,
    date date DEFAULT CURRENT_DATE NOT NULL,
    duration_minutes integer DEFAULT 25 NOT NULL,
    topic_id text,
    created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.projects (
    id text NOT NULL,
    user_id text NOT NULL,
    name text NOT NULL,
    description text DEFAULT ''::text,
    github_url text,
    technologies jsonb DEFAULT '[]'::jsonb,
    difficulty text NOT NULL,
    hours numeric DEFAULT 0 NOT NULL,
    status text DEFAULT 'not-started'::text NOT NULL,
    notes text DEFAULT ''::text,
    topic_ids jsonb DEFAULT '[]'::jsonb,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    CONSTRAINT projects_difficulty_check CHECK ((difficulty = ANY (ARRAY['beginner'::text, 'intermediate'::text, 'advanced'::text]))),
    CONSTRAINT projects_status_check CHECK ((status = ANY (ARRAY['not-started'::text, 'in-progress'::text, 'completed'::text])))
);

CREATE TABLE public.quiz_results (
    id bigint NOT NULL,
    user_id text NOT NULL,
    topic_id text NOT NULL,
    score integer NOT NULL,
    total integer NOT NULL,
    answers jsonb DEFAULT '{}'::jsonb,
    created_at timestamp with time zone DEFAULT now()
);

ALTER TABLE public.quiz_results ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.quiz_results_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

CREATE TABLE public.resources (
    id text NOT NULL,
    user_id text NOT NULL,
    title text NOT NULL,
    url text NOT NULL,
    category text NOT NULL,
    topic_id text,
    tags jsonb DEFAULT '[]'::jsonb,
    favorited boolean DEFAULT false NOT NULL,
    completed boolean DEFAULT false NOT NULL,
    notes text DEFAULT ''::text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    CONSTRAINT resources_category_check CHECK ((category = ANY (ARRAY['platforms'::text, 'youtube'::text, 'free-labs'::text, 'documentation'::text, 'communities'::text])))
);

CREATE TABLE public.sample_items (
    id bigint NOT NULL,
    title text NOT NULL,
    category text NOT NULL,
    difficulty text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT sample_items_difficulty_check CHECK ((difficulty = ANY (ARRAY['beginner'::text, 'intermediate'::text, 'advanced'::text])))
);

ALTER TABLE public.sample_items ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.sample_items_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

CREATE TABLE public.topics (
    id text NOT NULL,
    user_id text NOT NULL,
    title text NOT NULL,
    category text NOT NULL,
    difficulty text NOT NULL,
    priority text NOT NULL,
    estimated_hours numeric DEFAULT 1 NOT NULL,
    real_hours numeric DEFAULT 0 NOT NULL,
    status text DEFAULT 'not-started'::text NOT NULL,
    started_at date,
    completed_at date,
    notes text DEFAULT ''::text,
    overview text DEFAULT ''::text,
    theory text DEFAULT ''::text,
    concepts jsonb DEFAULT '[]'::jsonb,
    commands jsonb DEFAULT '[]'::jsonb,
    real_examples jsonb DEFAULT '[]'::jsonb,
    interview_questions jsonb DEFAULT '[]'::jsonb,
    best_practices jsonb DEFAULT '[]'::jsonb,
    common_mistakes jsonb DEFAULT '[]'::jsonb,
    checklist jsonb DEFAULT '[]'::jsonb,
    quiz jsonb DEFAULT '[]'::jsonb,
    related_topic_ids jsonb DEFAULT '[]'::jsonb,
    related_project_ids jsonb DEFAULT '[]'::jsonb,
    related_cert_ids jsonb DEFAULT '[]'::jsonb,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    CONSTRAINT topics_difficulty_check CHECK ((difficulty = ANY (ARRAY['beginner'::text, 'intermediate'::text, 'advanced'::text]))),
    CONSTRAINT topics_priority_check CHECK ((priority = ANY (ARRAY['low'::text, 'medium'::text, 'high'::text]))),
    CONSTRAINT topics_status_check CHECK ((status = ANY (ARRAY['not-started'::text, 'in-progress'::text, 'completed'::text])))
);

CREATE TABLE public.user_profiles (
    id text NOT NULL,
    display_name text,
    avatar_url text,
    goal text DEFAULT 'Land an IT Support L1 role'::text,
    roadmap_stage integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    avatar_key text,
    accent_color text DEFAULT '#FFFFFF'::text NOT NULL,
    CONSTRAINT user_profiles_accent_color_check CHECK ((accent_color = ANY (ARRAY['#E53935'::text, '#DC2626'::text, '#F97316'::text, '#F59E0B'::text, '#22C55E'::text, '#10B981'::text, '#06B6D4'::text, '#3B82F6'::text, '#A855F7'::text, '#EC4899'::text, '#FFFFFF'::text])))
);

CREATE TABLE public.xp_log (
    id bigint NOT NULL,
    user_id text NOT NULL,
    xp integer NOT NULL,
    reason text NOT NULL,
    entity_id text,
    created_at timestamp with time zone DEFAULT now()
);

ALTER TABLE public.xp_log ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.xp_log_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

ALTER TABLE ONLY public.achievements
    ADD CONSTRAINT achievements_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.activity_log
    ADD CONSTRAINT activity_log_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.activity_log
    ADD CONSTRAINT activity_log_user_id_active_date_key UNIQUE (user_id, active_date);

ALTER TABLE ONLY public.certifications
    ADD CONSTRAINT certifications_pkey PRIMARY KEY (id, user_id);

ALTER TABLE ONLY public.labs
    ADD CONSTRAINT labs_pkey PRIMARY KEY (id, user_id);

ALTER TABLE ONLY public.lesson_assessment_banks
    ADD CONSTRAINT lesson_assessment_banks_pkey PRIMARY KEY (topic_id, language);

ALTER TABLE ONLY public.notes
    ADD CONSTRAINT notes_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.placement_assessments
    ADD CONSTRAINT placement_assessments_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.pomodoro_sessions
    ADD CONSTRAINT pomodoro_sessions_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.projects
    ADD CONSTRAINT projects_pkey PRIMARY KEY (id, user_id);

ALTER TABLE ONLY public.quiz_results
    ADD CONSTRAINT quiz_results_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.resources
    ADD CONSTRAINT resources_pkey PRIMARY KEY (id, user_id);

ALTER TABLE ONLY public.sample_items
    ADD CONSTRAINT sample_items_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.topics
    ADD CONSTRAINT topics_pkey PRIMARY KEY (id, user_id);

ALTER TABLE ONLY public.user_profiles
    ADD CONSTRAINT user_profiles_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.xp_log
    ADD CONSTRAINT xp_log_pkey PRIMARY KEY (id);

CREATE INDEX idx_achievements_badge_key ON public.achievements USING btree (badge_key);

CREATE INDEX idx_achievements_user_id ON public.achievements USING btree (user_id);

CREATE INDEX idx_activity_date ON public.activity_log USING btree (active_date);

CREATE INDEX idx_activity_user_id ON public.activity_log USING btree (user_id);

CREATE INDEX idx_certifications_status ON public.certifications USING btree (status);

CREATE INDEX idx_certifications_user_id ON public.certifications USING btree (user_id);

CREATE INDEX idx_labs_status ON public.labs USING btree (status);

CREATE INDEX idx_labs_user_id ON public.labs USING btree (user_id);

CREATE INDEX idx_notes_pinned ON public.notes USING btree (pinned);

CREATE INDEX idx_notes_user_id ON public.notes USING btree (user_id);

CREATE INDEX idx_placement_assessments_user_created ON public.placement_assessments USING btree (user_id, created_at DESC);

CREATE INDEX idx_pomodoro_date ON public.pomodoro_sessions USING btree (date);

CREATE INDEX idx_pomodoro_user_id ON public.pomodoro_sessions USING btree (user_id);

CREATE INDEX idx_projects_status ON public.projects USING btree (status);

CREATE INDEX idx_projects_user_id ON public.projects USING btree (user_id);

CREATE INDEX idx_quiz_results_topic_id ON public.quiz_results USING btree (topic_id);

CREATE INDEX idx_quiz_results_user_id ON public.quiz_results USING btree (user_id);

CREATE INDEX idx_resources_category ON public.resources USING btree (category);

CREATE INDEX idx_resources_topic_id ON public.resources USING btree (topic_id);

CREATE INDEX idx_resources_user_id ON public.resources USING btree (user_id);

CREATE INDEX idx_topics_category ON public.topics USING btree (category);

CREATE INDEX idx_topics_status ON public.topics USING btree (status);

CREATE INDEX idx_topics_user_id ON public.topics USING btree (user_id);

CREATE INDEX idx_user_profiles_id ON public.user_profiles USING btree (id);

CREATE INDEX idx_xp_log_user_id ON public.xp_log USING btree (user_id);

ALTER TABLE ONLY public.achievements
    ADD CONSTRAINT achievements_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.user_profiles(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.activity_log
    ADD CONSTRAINT activity_log_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.user_profiles(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.certifications
    ADD CONSTRAINT certifications_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.user_profiles(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.labs
    ADD CONSTRAINT labs_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.user_profiles(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.notes
    ADD CONSTRAINT notes_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.user_profiles(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.placement_assessments
    ADD CONSTRAINT placement_assessments_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.user_profiles(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.pomodoro_sessions
    ADD CONSTRAINT pomodoro_sessions_topic_owner_fkey FOREIGN KEY (topic_id, user_id) REFERENCES public.topics(id, user_id) ON DELETE SET NULL (topic_id);

ALTER TABLE ONLY public.pomodoro_sessions
    ADD CONSTRAINT pomodoro_sessions_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.user_profiles(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.projects
    ADD CONSTRAINT projects_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.user_profiles(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.quiz_results
    ADD CONSTRAINT quiz_results_topic_owner_fkey FOREIGN KEY (topic_id, user_id) REFERENCES public.topics(id, user_id) ON DELETE CASCADE;

ALTER TABLE ONLY public.quiz_results
    ADD CONSTRAINT quiz_results_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.user_profiles(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.resources
    ADD CONSTRAINT resources_topic_owner_fkey FOREIGN KEY (topic_id, user_id) REFERENCES public.topics(id, user_id) ON DELETE SET NULL (topic_id);

ALTER TABLE ONLY public.resources
    ADD CONSTRAINT resources_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.user_profiles(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.topics
    ADD CONSTRAINT topics_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.user_profiles(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.xp_log
    ADD CONSTRAINT xp_log_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.user_profiles(id) ON DELETE CASCADE;

ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;

CREATE POLICY achievements_insert ON public.achievements FOR INSERT WITH CHECK ((user_id = (auth.uid())::text));

CREATE POLICY achievements_select ON public.achievements FOR SELECT USING ((user_id = (auth.uid())::text));

CREATE POLICY activity_insert ON public.activity_log FOR INSERT WITH CHECK ((user_id = (auth.uid())::text));

ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY activity_select ON public.activity_log FOR SELECT USING ((user_id = (auth.uid())::text));

ALTER TABLE public.certifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY certifications_delete ON public.certifications FOR DELETE USING ((user_id = (auth.uid())::text));

CREATE POLICY certifications_insert ON public.certifications FOR INSERT WITH CHECK ((user_id = (auth.uid())::text));

CREATE POLICY certifications_select ON public.certifications FOR SELECT USING ((user_id = (auth.uid())::text));

CREATE POLICY certifications_update ON public.certifications FOR UPDATE USING ((user_id = (auth.uid())::text));

ALTER TABLE public.labs ENABLE ROW LEVEL SECURITY;

CREATE POLICY labs_delete ON public.labs FOR DELETE USING ((user_id = (auth.uid())::text));

CREATE POLICY labs_insert ON public.labs FOR INSERT WITH CHECK ((user_id = (auth.uid())::text));

CREATE POLICY labs_select ON public.labs FOR SELECT USING ((user_id = (auth.uid())::text));

CREATE POLICY labs_update ON public.labs FOR UPDATE USING ((user_id = (auth.uid())::text));

ALTER TABLE public.lesson_assessment_banks ENABLE ROW LEVEL SECURITY;

CREATE POLICY lesson_assessment_banks_authenticated_read ON public.lesson_assessment_banks FOR SELECT TO authenticated USING ((( SELECT auth.uid() AS uid) IS NOT NULL));

ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY notes_delete ON public.notes FOR DELETE USING ((user_id = (auth.uid())::text));

CREATE POLICY notes_insert ON public.notes FOR INSERT WITH CHECK ((user_id = (auth.uid())::text));

CREATE POLICY notes_select ON public.notes FOR SELECT USING ((user_id = (auth.uid())::text));

CREATE POLICY notes_update ON public.notes FOR UPDATE USING ((user_id = (auth.uid())::text));

ALTER TABLE public.placement_assessments ENABLE ROW LEVEL SECURITY;

CREATE POLICY placement_assessments_owner_insert ON public.placement_assessments FOR INSERT WITH CHECK ((user_id = (auth.uid())::text));

CREATE POLICY placement_assessments_owner_select ON public.placement_assessments FOR SELECT USING ((user_id = (auth.uid())::text));

CREATE POLICY pomodoro_delete ON public.pomodoro_sessions FOR DELETE USING ((user_id = (auth.uid())::text));

CREATE POLICY pomodoro_insert ON public.pomodoro_sessions FOR INSERT WITH CHECK ((user_id = (auth.uid())::text));

CREATE POLICY pomodoro_select ON public.pomodoro_sessions FOR SELECT USING ((user_id = (auth.uid())::text));

ALTER TABLE public.pomodoro_sessions ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY projects_delete ON public.projects FOR DELETE USING ((user_id = (auth.uid())::text));

CREATE POLICY projects_insert ON public.projects FOR INSERT WITH CHECK ((user_id = (auth.uid())::text));

CREATE POLICY projects_select ON public.projects FOR SELECT USING ((user_id = (auth.uid())::text));

CREATE POLICY projects_update ON public.projects FOR UPDATE USING ((user_id = (auth.uid())::text));

CREATE POLICY quiz_insert ON public.quiz_results FOR INSERT WITH CHECK ((user_id = (auth.uid())::text));

ALTER TABLE public.quiz_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY quiz_select ON public.quiz_results FOR SELECT USING ((user_id = (auth.uid())::text));

ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;

CREATE POLICY resources_delete ON public.resources FOR DELETE USING ((user_id = (auth.uid())::text));

CREATE POLICY resources_insert ON public.resources FOR INSERT WITH CHECK ((user_id = (auth.uid())::text));

CREATE POLICY resources_select ON public.resources FOR SELECT USING ((user_id = (auth.uid())::text));

CREATE POLICY resources_update ON public.resources FOR UPDATE USING ((user_id = (auth.uid())::text));

ALTER TABLE public.sample_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY sample_items_public_read ON public.sample_items FOR SELECT TO anon, authenticated USING (true);

ALTER TABLE public.topics ENABLE ROW LEVEL SECURITY;

CREATE POLICY topics_delete ON public.topics FOR DELETE USING ((user_id = (auth.uid())::text));

CREATE POLICY topics_insert ON public.topics FOR INSERT WITH CHECK ((user_id = (auth.uid())::text));

CREATE POLICY topics_select ON public.topics FOR SELECT USING ((user_id = (auth.uid())::text));

CREATE POLICY topics_update ON public.topics FOR UPDATE USING ((user_id = (auth.uid())::text));

ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY user_profiles_delete ON public.user_profiles FOR DELETE USING ((id = (auth.uid())::text));

CREATE POLICY user_profiles_insert ON public.user_profiles FOR INSERT WITH CHECK ((id = (auth.uid())::text));

CREATE POLICY user_profiles_select ON public.user_profiles FOR SELECT USING ((id = (auth.uid())::text));

CREATE POLICY user_profiles_update ON public.user_profiles FOR UPDATE USING ((id = (auth.uid())::text));

CREATE POLICY xp_insert ON public.xp_log FOR INSERT WITH CHECK ((user_id = (auth.uid())::text));

ALTER TABLE public.xp_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY xp_select ON public.xp_log FOR SELECT USING ((user_id = (auth.uid())::text));

-- Supabase project defaults may include TRUNCATE, which is outside RLS.
DO $$
DECLARE
  table_name text;
BEGIN
  FOREACH table_name IN ARRAY ARRAY[
    'achievements', 'activity_log', 'certifications', 'labs', 'lesson_assessment_banks',
    'notes', 'placement_assessments', 'pomodoro_sessions', 'projects', 'quiz_results',
    'resources', 'sample_items', 'topics', 'user_profiles', 'xp_log'
  ] LOOP
    EXECUTE format('REVOKE ALL ON public.%I FROM PUBLIC, anon, authenticated', table_name);
    EXECUTE format('GRANT SELECT ON public.%I TO authenticated', table_name);
    IF table_name NOT IN ('sample_items', 'lesson_assessment_banks') THEN
      EXECUTE format('GRANT INSERT, UPDATE, DELETE ON public.%I TO authenticated', table_name);
    END IF;
  END LOOP;
END;
$$;

GRANT SELECT ON public.sample_items TO anon;
GRANT USAGE ON SEQUENCE public.activity_log_id_seq, public.quiz_results_id_seq, public.xp_log_id_seq TO authenticated;

REVOKE ALL ON FUNCTION public.get_public_leaderboard(integer, integer), public.get_user_stats(text),
  public.log_xp(text, integer, text, text), public.upsert_activity_log(text),
  public.upsert_user_profile(text, text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_public_leaderboard(integer, integer), public.get_user_stats(text),
  public.log_xp(text, integer, text, text), public.upsert_activity_log(text),
  public.upsert_user_profile(text, text, text) TO authenticated;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('profile-avatars', 'profile-avatars', false, 5242880, ARRAY['image/jpeg','image/png','image/webp']);

CREATE POLICY profile_avatars_owner ON storage.objects FOR ALL TO authenticated
  USING (bucket_id = 'profile-avatars' AND (storage.foldername(name))[1] = (SELECT auth.uid())::text)
  WITH CHECK (bucket_id = 'profile-avatars' AND (storage.foldername(name))[1] = (SELECT auth.uid())::text);

-- Create the parent row before the browser seeds the learner's roadmap.
CREATE SCHEMA IF NOT EXISTS private;
CREATE FUNCTION private.create_roadmap_profile() RETURNS trigger
  LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.user_profiles (id, display_name, avatar_url)
  VALUES (NEW.id::text, NEW.raw_user_meta_data->>'name', NEW.raw_user_meta_data->>'avatar_url')
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.create_roadmap_profile() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER create_roadmap_profile AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION private.create_roadmap_profile();
