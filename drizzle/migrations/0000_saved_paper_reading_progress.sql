ALTER TABLE public.saved_papers
  ADD COLUMN IF NOT EXISTS last_read_page integer NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS reading_progress integer NOT NULL DEFAULT 0;