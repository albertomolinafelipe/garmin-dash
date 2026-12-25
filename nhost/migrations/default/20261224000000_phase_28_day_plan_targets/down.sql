-- Preserve target information in the text field when reverting to note-only plans.
UPDATE public.day_plans SET note = concat_ws(' · ', note,
  'Effort ' || effort || '/5', duration_min || ' min',
  distance_m || ' m', elevation_gain_m || ' m ascent')
WHERE num_nonnulls(effort, duration_min, distance_m, elevation_gain_m) > 0;
ALTER TABLE public.day_plans
  ALTER COLUMN note SET NOT NULL,
  DROP COLUMN effort, DROP COLUMN duration_min,
  DROP COLUMN distance_m, DROP COLUMN elevation_gain_m;
