-- Run via psql after phase 18 on databases with existing segments or tracks.
-- Safe to rerun after interruption. Run separately from activity sync.
\set ON_ERROR_STOP on

-- Remeasure existing segments the same way: the watch's distance over the
-- source activity's samples the line was built from, from the one at the
-- line's first point to the first one after it at its last point. Segments
-- whose source activity is gone keep their length.
UPDATE public.segments seg
SET length_m = m.watch_m
FROM (
  SELECT g.id, max(s.distance_m) - min(s.distance_m) AS watch_m
  FROM public.segments g
  CROSS JOIN LATERAL (
    SELECT min(x.recorded_at) AS t0
    FROM public.activity_samples x
    WHERE x.activity_id = g.source_activity_id
      AND ST_Equals(x.geom, ST_StartPoint(g.geom))
  ) a
  CROSS JOIN LATERAL (
    SELECT min(x.recorded_at) AS t1
    FROM public.activity_samples x
    WHERE x.activity_id = g.source_activity_id
      AND x.recorded_at > a.t0
      AND ST_Equals(x.geom, ST_EndPoint(g.geom))
  ) b
  JOIN public.activity_samples s
    ON s.activity_id = g.source_activity_id
   AND s.recorded_at BETWEEN a.t0 AND b.t1
  GROUP BY g.id
) m
WHERE seg.id = m.id AND m.watch_m IS NOT NULL;

-- Tracks for every activity with located samples that has none yet.
SELECT public.refresh_activity_track(a.id)
FROM public.activities a
WHERE NOT EXISTS (SELECT 1 FROM public.activity_tracks t WHERE t.activity_id = a.id)
  AND EXISTS (
    SELECT 1 FROM public.activity_samples s
    WHERE s.activity_id = a.id AND s.geom IS NOT NULL
  );

-- Rematch every segment against the new lengths, threshold and tracks.
-- Commit one segment at a time; each call atomically replaces its efforts.
SELECT format('SELECT public.match_segment(%s);', id)
FROM public.segments ORDER BY id
\gexec
