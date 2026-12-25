ALTER TABLE public.day_plans
  ALTER COLUMN note DROP NOT NULL,
  ADD COLUMN effort integer CHECK (effort BETWEEN 1 AND 5),
  ADD COLUMN duration_min integer CHECK (duration_min > 0),
  ADD COLUMN distance_m numeric CHECK (distance_m > 0 AND distance_m < 'Infinity'::numeric),
  ADD COLUMN elevation_gain_m numeric CHECK (elevation_gain_m >= 0 AND elevation_gain_m < 'Infinity'::numeric),
  ADD CONSTRAINT day_plans_content CHECK (
    num_nonnulls(note, effort, duration_min, distance_m, elevation_gain_m) > 0
  ),
  ADD CONSTRAINT day_plans_distance_sport CHECK (distance_m IS NULL OR
    (sport IS NOT NULL AND sport IN ('running','hiking','skiing','cycling','swimming'))),
  ADD CONSTRAINT day_plans_ascent_sport CHECK (elevation_gain_m IS NULL OR
    (sport IS NOT NULL AND sport IN ('running','hiking','skiing','cycling')));
COMMENT ON COLUMN public.day_plans.effort IS 'Target perceived effort (1–5), same scale as activities.effort; not an HR zone.';
