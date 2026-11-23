CREATE TABLE public.lesson_assessment_banks (
  topic_id text NOT NULL,
  language text NOT NULL CHECK (language IN ('en', 'es')),
  questions jsonb NOT NULL,
  content_version integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT lesson_assessment_banks_pkey PRIMARY KEY (topic_id, language),
  CONSTRAINT lesson_assessment_banks_questions_array CHECK (
    CASE
      WHEN jsonb_typeof(questions) = 'array' THEN jsonb_array_length(questions) BETWEEN 10 AND 15
      ELSE false
    END
  )
);

ALTER TABLE public.lesson_assessment_banks ENABLE ROW LEVEL SECURITY;

CREATE POLICY lesson_assessment_banks_authenticated_read
  ON public.lesson_assessment_banks
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) IS NOT NULL);

REVOKE ALL ON TABLE public.lesson_assessment_banks FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.lesson_assessment_banks TO authenticated;
