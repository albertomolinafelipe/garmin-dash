-- NULL keeps existing Calendar rows independent (including duplicate goals).
-- TRUE identifies the one editable Planner cell for that week/sport/metric.
-- Ownership stays with the week, not a resizable or removable block.
CREATE EXTENSION IF NOT EXISTS btree_gist;
ALTER TABLE public.week_objectives
  ADD COLUMN planner_managed boolean,
  ADD CONSTRAINT week_objectives_planner_cell CHECK (
    planner_managed IS NULL OR (planner_managed AND sport IS NOT NULL AND (
      (sport = 'running' AND metric IN ('distance', 'elevation')) OR
      (sport IN ('strength', 'mobility') AND metric = 'duration')
    ))
  ),
  ADD CONSTRAINT week_objectives_planner_key UNIQUE (week, sport, metric, planner_managed),
  -- Concurrent Calendar and Planner saves must not create conflicting goals.
  ADD CONSTRAINT week_objectives_one_source EXCLUDE USING gist (
    week WITH =, sport WITH =, metric WITH =, (planner_managed IS TRUE) WITH <>
  );
