-- Segment matching fixes.
--
-- * save_segment measures a segment by the watch's distance, as match_efforts
--   measures each effort, instead of the raw GPS line's length.
-- * match_efforts lets the run pass up to 40 m (was 30) from each checkpoint,
--   for GPS drift in canyons and slightly different lines through bends. The
--   50 m off-route limit still bounds how far a run may stray.
-- * Backfills what the sync never did: tracks for activities synced after
--   phase 17 (the sync now refreshes and matches each activity it writes).

CREATE OR REPLACE FUNCTION public.match_efforts(p_segment_id bigint, p_activity_id bigint)
RETURNS integer
LANGUAGE plpgsql
VOLATILE
AS $$
DECLARE
  c_pass_radius_m CONSTANT double precision := 25;
  c_off_route_m CONSTANT double precision := 50;
  c_coverage_m CONSTANT double precision := 40;
  c_checkpoint_m CONSTANT double precision := 20;
  c_length_tolerance CONSTANT double precision := 0.15;

  v_seg public.segments;
  v_seg_geog geography;
  v_checkpoints geography[];
  v_starts timestamptz[];
  v_ends timestamptz[];
  v_start timestamptz;
  v_end timestamptz;
  v_last_end timestamptz := '-infinity';
  v_n bigint;
  v_on_route boolean;
  v_run geography;
  v_distance double precision;
  v_elapsed integer;
  v_count integer := 0;
BEGIN
  DELETE FROM public.segment_efforts
  WHERE segment_id = p_segment_id AND activity_id = p_activity_id;

  SELECT * INTO v_seg FROM public.segments WHERE id = p_segment_id;
  IF NOT FOUND THEN
    RETURN 0;
  END IF;

  -- Callers filter by sport already; this keeps a direct call honest.
  IF NOT EXISTS (
    SELECT 1 FROM public.activity_tracks t
    WHERE t.activity_id = p_activity_id AND t.sport = v_seg.sport
  ) THEN
    RETURN 0;
  END IF;

  v_starts := ARRAY(
    SELECT public.segment_passes(p_activity_id, ST_StartPoint(v_seg.geom), c_pass_radius_m)
  );
  v_ends := ARRAY(
    SELECT public.segment_passes(p_activity_id, ST_EndPoint(v_seg.geom), c_pass_radius_m)
  );
  IF cardinality(v_starts) = 0 OR cardinality(v_ends) = 0 THEN
    RETURN 0;
  END IF;

  v_seg_geog := v_seg.geom::geography;
  v_checkpoints := ARRAY(
    SELECT (ST_DumpPoints(ST_Segmentize(v_seg_geog, c_checkpoint_m)::geometry)).geom::geography
  );

  FOREACH v_start IN ARRAY v_starts LOOP
    CONTINUE WHEN v_start < v_last_end;

    -- Accepted efforts end before the next start considered, so the first end
    -- after this start is never one already used.
    SELECT min(e) INTO v_end FROM unnest(v_ends) e WHERE e > v_start;
    EXIT WHEN v_end IS NULL;

    v_elapsed := round(extract(epoch FROM v_end - v_start))::integer;
    CONTINUE WHEN v_elapsed <= 0;

    SELECT
      count(*),
      bool_and(ST_DWithin(s.geom::geography, v_seg_geog, c_off_route_m)),
      ST_MakeLine(s.geom ORDER BY s.recorded_at)::geography,
      max(s.distance_m) - min(s.distance_m)
    INTO v_n, v_on_route, v_run, v_distance
    FROM public.activity_samples s
    WHERE s.activity_id = p_activity_id
      AND s.recorded_at BETWEEN v_start AND v_end
      AND s.geom IS NOT NULL;

    CONTINUE WHEN v_n < 2 OR NOT v_on_route;

    v_distance := coalesce(v_distance, ST_Length(v_run));
    CONTINUE WHEN abs(v_distance - v_seg.length_m) > c_length_tolerance * v_seg.length_m;

    CONTINUE WHEN EXISTS (
      SELECT 1 FROM unnest(v_checkpoints) c
      WHERE NOT ST_DWithin(c, v_run, c_coverage_m)
    );

    INSERT INTO public.segment_efforts (
      segment_id, activity_id, started_at, ended_at, elapsed_s,
      distance_m, avg_hr, max_hr, ascent_m, descent_m
    )
    SELECT
      p_segment_id, p_activity_id, v_start, v_end, v_elapsed,
      coalesce(st.distance_m, v_distance), st.avg_hr, st.max_hr, st.ascent_m, st.descent_m
    FROM public.sample_range_stats(p_activity_id, v_start, v_end) st;

    v_last_end := v_end;
    v_count := v_count + 1;
  END LOOP;

  RETURN v_count;
END;
$$;

CREATE OR REPLACE FUNCTION public.save_segment(
  activity_id bigint,
  from_elapsed_s integer,
  to_elapsed_s integer,
  name text
)
RETURNS SETOF public.segments
LANGUAGE plpgsql
VOLATILE
AS $$
DECLARE
  v_sport text;
  v_lo integer := least(save_segment.from_elapsed_s, save_segment.to_elapsed_s);
  v_hi integer := greatest(save_segment.from_elapsed_s, save_segment.to_elapsed_s);
  v_geom geometry;
  v_points bigint;
  v_altitudes real[];
  v_watch_m double precision;
  v_length double precision;
  v_id bigint;
BEGIN
  SELECT public.activity_sport(a.activity_type, a.subtype) INTO v_sport
  FROM public.activities a
  WHERE a.id = save_segment.activity_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'activity % does not exist', save_segment.activity_id;
  END IF;
  IF v_sport IS NULL OR v_sport NOT IN ('running', 'skiing') THEN
    RAISE EXCEPTION 'segments can only be saved from running or skiing activities';
  END IF;

  SELECT
    ST_MakeLine(s.geom ORDER BY s.recorded_at) FILTER (WHERE s.geom IS NOT NULL),
    count(s.geom),
    array_agg(s.altitude_m ORDER BY s.recorded_at),
    max(s.distance_m) - min(s.distance_m)
  INTO v_geom, v_points, v_altitudes, v_watch_m
  FROM public.activity_samples s
  WHERE s.activity_id = save_segment.activity_id
    AND s.elapsed_s BETWEEN v_lo AND v_hi;

  IF v_points < 2 THEN
    RAISE EXCEPTION 'the selection has no GPS track';
  END IF;

  -- The watch's distance, as match_efforts measures each effort. The raw line
  -- is longer by its GPS jitter, by a third on a slow climb, which put the
  -- segment outside the length tolerance of its own efforts.
  v_length := coalesce(v_watch_m, ST_Length(v_geom::geography));
  IF v_length < 200 THEN
    RAISE EXCEPTION 'segment is % m long; the minimum is 200 m', round(v_length)
      USING ERRCODE = 'check_violation';
  END IF;

  INSERT INTO public.segments (
    name, sport, geom, length_m, elevation_gain_m, elevation_delta_m, source_activity_id
  )
  SELECT
    btrim(save_segment.name),
    v_sport,
    v_geom,
    v_length,
    (SELECT c.ascent_m FROM public.climb_totals(v_altitudes) c),
    (SELECT z FROM unnest(v_altitudes) WITH ORDINALITY u(z, i)
      WHERE z IS NOT NULL ORDER BY i DESC LIMIT 1)
    - (SELECT z FROM unnest(v_altitudes) WITH ORDINALITY u(z, i)
      WHERE z IS NOT NULL ORDER BY i LIMIT 1),
    save_segment.activity_id
  RETURNING segments.id INTO v_id;

  PERFORM public.match_segment(v_id);

  RETURN QUERY SELECT * FROM public.segments seg WHERE seg.id = v_id;
END;
$$;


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
SELECT public.match_segment(seg.id) FROM public.segments seg;
