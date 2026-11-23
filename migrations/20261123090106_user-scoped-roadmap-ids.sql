-- These tables hold per-user progress for rows whose catalog IDs are shared
-- across every account. Keep existing rows and make identity unique per owner.
-- Child topic references include user_id so they cannot cross user boundaries.

ALTER TABLE public.resources
  DROP CONSTRAINT IF EXISTS resources_topic_id_fkey;
ALTER TABLE public.pomodoro_sessions
  DROP CONSTRAINT IF EXISTS pomodoro_sessions_topic_id_fkey;
ALTER TABLE public.quiz_results
  DROP CONSTRAINT IF EXISTS quiz_results_topic_id_fkey;

ALTER TABLE public.topics DROP CONSTRAINT IF EXISTS topics_pkey;
ALTER TABLE public.topics ADD CONSTRAINT topics_pkey PRIMARY KEY (id, user_id);

ALTER TABLE public.labs DROP CONSTRAINT IF EXISTS labs_pkey;
ALTER TABLE public.labs ADD CONSTRAINT labs_pkey PRIMARY KEY (id, user_id);

ALTER TABLE public.projects DROP CONSTRAINT IF EXISTS projects_pkey;
ALTER TABLE public.projects ADD CONSTRAINT projects_pkey PRIMARY KEY (id, user_id);

ALTER TABLE public.certifications DROP CONSTRAINT IF EXISTS certifications_pkey;
ALTER TABLE public.certifications ADD CONSTRAINT certifications_pkey PRIMARY KEY (id, user_id);

ALTER TABLE public.resources DROP CONSTRAINT IF EXISTS resources_pkey;
ALTER TABLE public.resources ADD CONSTRAINT resources_pkey PRIMARY KEY (id, user_id);

ALTER TABLE public.resources
  ADD CONSTRAINT resources_topic_owner_fkey
  FOREIGN KEY (topic_id, user_id)
  REFERENCES public.topics (id, user_id)
  ON DELETE SET NULL (topic_id);

ALTER TABLE public.pomodoro_sessions
  ADD CONSTRAINT pomodoro_sessions_topic_owner_fkey
  FOREIGN KEY (topic_id, user_id)
  REFERENCES public.topics (id, user_id)
  ON DELETE SET NULL (topic_id);

ALTER TABLE public.quiz_results
  ADD CONSTRAINT quiz_results_topic_owner_fkey
  FOREIGN KEY (topic_id, user_id)
  REFERENCES public.topics (id, user_id)
  ON DELETE CASCADE;
