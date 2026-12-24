-- Historical plans have no reliable authorship signal. Dashboard inserts use
-- the same default; the coach CLI explicitly marks its own suggestions.
ALTER TABLE public.day_plans
  ADD COLUMN source text NOT NULL DEFAULT 'athlete'
  CHECK (source IN ('athlete', 'coach'));
