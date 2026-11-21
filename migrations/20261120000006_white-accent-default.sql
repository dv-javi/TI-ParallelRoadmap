-- New profiles without a saved accent use the OLED white default.
-- Existing accent values remain untouched so saved preferences are preserved.
ALTER TABLE public.user_profiles
  ALTER COLUMN accent_color SET DEFAULT '#FFFFFF';
