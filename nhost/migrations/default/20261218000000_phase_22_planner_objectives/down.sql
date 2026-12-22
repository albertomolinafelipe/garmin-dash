-- Keep the targets as ordinary Calendar objectives on rollback.
ALTER TABLE public.week_objectives
  DROP CONSTRAINT week_objectives_one_source,
  DROP COLUMN planner_managed;
