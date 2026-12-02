-- Segments: a saved stretch of a running or skiing activity, and the efforts on
-- it found in every activity of the same sport. See .nhost-code/SEGMENTS_DESIGN.md.
--
-- Everything here is derived from activity_samples except segments.name. The
-- efforts and the tracks are rewritten by the match_* and refresh_* functions,
-- never edited by hand.

-- The sport an activity counts as for segments. Mirrors categoryOf in
-- dashboard/src/lib/activity-types.ts, in the same order, for the two sports
-- that have segments: climbing subtypes win, then running, then swimming and
-- cycling (so "ski" inside one of those does not count), then skiing.
CREATE FUNCTION public.activity_sport(activity_type text, subtype text)
RETURNS text
LANGUAGE sql
IMMUTABLE
PARALLEL SAFE
AS $$
  SELECT CASE
    WHEN subtype IN ('boulder', 'route', 'board', 'mix') THEN NULL
    WHEN lower(activity_type) IN
      ('rock_climbing', 'bouldering', 'indoor_climbing', 'climbing') THEN NULL
    WHEN lower(activity_type) LIKE '%running%' THEN 'running'
    WHEN lower(activity_type) LIKE '%swimming%' THEN NULL
    WHEN lower(activity_type) LIKE '%cycling%'
      OR lower(activity_type) LIKE '%biking%' THEN NULL
    WHEN lower(activity_type) LIKE '%ski%' THEN 'skiing'
  END;
$$;

-- Total ascent and descent over an ordered altitude series, with the same
-- hysteresis as cumulativeClimb in dashboard/src/lib/samples.ts: a change counts
-- only once it moves threshold_m away from the last level where something was
-- counted. NULL altitudes are skipped; no altitude at all gives NULLs.
CREATE FUNCTION public.climb_totals(
  altitudes real[],
  threshold_m double precision DEFAULT 1.5,
  OUT ascent_m real,
  OUT descent_m real
)
LANGUAGE plpgsql
IMMUTABLE
PARALLEL SAFE
AS $$
DECLARE
  z real;
  ref real;
  up double precision := 0;
  down double precision := 0;
BEGIN
  FOREACH z IN ARRAY coalesce(altitudes, '{}'::real[]) LOOP
    CONTINUE WHEN z IS NULL;
    IF ref IS NULL THEN
      ref := z;
    ELSIF z - ref >= threshold_m THEN
      up := up + (z - ref);
      ref := z;
    ELSIF ref - z >= threshold_m THEN
      down := down + (ref - z);
      ref := z;
    END IF;
  END LOOP;
  IF ref IS NOT NULL THEN
    ascent_m := up;
    descent_m := down;
  END IF;
END;
$$;

-- Totals over the samples of one activity between two instants, inclusive.
-- Heart rate is time-weighted like rangeStats: each sample counts for the time
-- until the next one in the range, which handles smart recording's uneven
-- spacing. A range where only the last sample has HR averages to that value.
CREATE FUNCTION public.sample_range_stats(
  p_activity_id bigint,
  p_from timestamptz,
  p_to timestamptz
)
RETURNS TABLE (
  distance_m double precision,
  avg_hr real,
  max_hr smallint,
  ascent_m real,
  descent_m real
)
LANGUAGE sql
STABLE
AS $$
  WITH s AS (
    SELECT
      x.recorded_at,
      x.hr,
      x.altitude_m,
      x.distance_m,
      extract(epoch FROM lead(x.recorded_at) OVER (ORDER BY x.recorded_at)
        - x.recorded_at) AS dt
    FROM public.activity_samples x
    WHERE x.activity_id = p_activity_id
      AND x.recorded_at BETWEEN p_from AND p_to
  ),
  agg AS (
    SELECT
      max(s.distance_m) - min(s.distance_m) AS distance_m,
      sum(s.hr * s.dt) FILTER (WHERE s.hr IS NOT NULL) AS hr_sum,
      sum(s.dt) FILTER (WHERE s.hr IS NOT NULL) AS hr_time,
      max(s.hr) AS max_hr,
      array_agg(s.altitude_m ORDER BY s.recorded_at) AS altitudes
    FROM s
  )
  SELECT
    a.distance_m::double precision,
    coalesce(a.hr_sum / nullif(a.hr_time, 0), a.max_hr)::real,
    a.max_hr,
    c.ascent_m,
    c.descent_m
  FROM agg a
  CROSS JOIN LATERAL public.climb_totals(a.altitudes) c;
$$;

CREATE TABLE public.segments (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL,
  sport text NOT NULL REFERENCES public.sports(value) ON UPDATE CASCADE,
  -- Built from the full-resolution samples, never from the chart's thinned points.
  geom geometry(LineString, 4326) NOT NULL,
  length_m double precision NOT NULL,
  elevation_gain_m double precision NULL,
  -- End minus start: the sign tells a climb from a descent.
  elevation_delta_m double precision NULL,
  source_activity_id bigint NULL
    REFERENCES public.activities(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT segments_name_not_blank CHECK (btrim(name) <> ''),
  CONSTRAINT segments_sport CHECK (sport IN ('running', 'skiing')),
  -- Shorter segments match unreliably and their times are mostly GPS noise.
  CONSTRAINT segments_min_length CHECK (length_m >= 200)
);

CREATE INDEX segments_geom_idx ON public.segments USING gist (geom);
CREATE INDEX segments_source_activity_id_idx ON public.segments (source_activity_id);

CREATE TABLE public.segment_efforts (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  segment_id bigint NOT NULL REFERENCES public.segments(id) ON DELETE CASCADE,
  activity_id bigint NOT NULL REFERENCES public.activities(id) ON DELETE CASCADE,
  -- The matched start and end samples.
  started_at timestamptz NOT NULL,
  ended_at timestamptz NOT NULL,
  -- Pauses included.
  elapsed_s integer NOT NULL,
  distance_m double precision NOT NULL,
  avg_hr real NULL,
  max_hr smallint NULL,
  ascent_m real NULL,
  descent_m real NULL,
  -- One activity can hold several efforts on a segment: laps, repeats.
  CONSTRAINT segment_efforts_unique UNIQUE (segment_id, activity_id, started_at),
  CONSTRAINT segment_efforts_order CHECK (ended_at > started_at),
  CONSTRAINT segment_efforts_elapsed CHECK (elapsed_s > 0)
);

-- segment_id lookups use the unique constraint's index.
CREATE INDEX segment_efforts_activity_id_idx ON public.segment_efforts (activity_id);

-- One simplified line per activity with a GPS track, used only as the coarse
-- spatial filter so matching never reads the samples of activities that are
-- nowhere near a segment. A table rather than a materialized view so the sync
-- can refresh one activity at a time.
CREATE TABLE public.activity_tracks (
  activity_id bigint PRIMARY KEY REFERENCES public.activities(id) ON DELETE CASCADE,
  sport text NULL REFERENCES public.sports(value) ON UPDATE CASCADE,
  geom geometry(LineString, 4326) NOT NULL
);

-- Matching measures in metres through ::geography, and only an index on the
-- geography expression serves those ST_DWithin calls.
CREATE INDEX activity_tracks_geog_idx
  ON public.activity_tracks USING gist ((geom::geography));

-- Rebuild one activity's track from its samples. Activities without at least
-- two located samples (treadmill, indoor) get no track and so never match.
--
-- The 0.00002 degree tolerance moves the line by at most ~2 m, which keeps it
-- inside the 30 m coarse filter for any sample within the 25 m pass radius.
CREATE FUNCTION public.refresh_activity_track(p_activity_id bigint)
RETURNS void
LANGUAGE sql
VOLATILE
AS $$
  DELETE FROM public.activity_tracks WHERE activity_id = p_activity_id;

  INSERT INTO public.activity_tracks (activity_id, sport, geom)
  SELECT a.id, public.activity_sport(a.activity_type, a.subtype), t.geom
  FROM public.activities a
  CROSS JOIN LATERAL (
    SELECT
      ST_Simplify(ST_MakeLine(s.geom ORDER BY s.recorded_at), 0.00002, true) AS geom,
      count(*) AS n
    FROM public.activity_samples s
    WHERE s.activity_id = a.id AND s.geom IS NOT NULL
  ) t
  WHERE a.id = p_activity_id AND t.n >= 2;
$$;

-- The times an activity passes a point: samples within p_radius_m of it,
-- grouped into runs of consecutive located samples. Each run is one pass, timed
-- at its sample closest to the point.
CREATE FUNCTION public.segment_passes(
  p_activity_id bigint,
  p_point geometry,
  p_radius_m double precision
)
RETURNS SETOF timestamptz
LANGUAGE sql
STABLE
AS $$
  WITH located AS (
    SELECT
      s.recorded_at,
      s.geom,
      row_number() OVER (ORDER BY s.recorded_at) AS rn
    FROM public.activity_samples s
    WHERE s.activity_id = p_activity_id AND s.geom IS NOT NULL
  ),
  near AS (
    SELECT
      l.recorded_at,
      ST_Distance(l.geom::geography, p_point::geography) AS d,
      l.rn - row_number() OVER (ORDER BY l.recorded_at) AS pass
    FROM located l
    WHERE ST_DWithin(l.geom::geography, p_point::geography, p_radius_m)
  )
  SELECT recorded_at
  FROM (
    SELECT DISTINCT ON (n.pass) n.recorded_at
    FROM near n
    ORDER BY n.pass, n.d, n.recorded_at
  ) p
  ORDER BY recorded_at;
$$;

-- Rewrite the efforts of one activity on one segment.
--
-- Start passes are walked in time order; each pairs with the first end pass
-- after it, so riding a segment backwards never matches. A pair is accepted
-- only when the run between them
--   * stays within c_off_route_m of the segment line,
--   * comes within c_coverage_m of a checkpoint every c_checkpoint_m along the
--     segment (this rejects shortcuts the first check alone lets through), and
--   * covers the segment's length within c_length_tolerance.
-- A rejected pair leaves its end pass free for a later start, and a start that
-- falls inside an accepted effort is skipped, so efforts never overlap.
--
-- Start and end snap to the nearest sample, about a second of error.
CREATE FUNCTION public.match_efforts(p_segment_id bigint, p_activity_id bigint)
RETURNS integer
LANGUAGE plpgsql
VOLATILE
AS $$
DECLARE
  c_pass_radius_m CONSTANT double precision := 25;
  c_off_route_m CONSTANT double precision := 50;
  c_coverage_m CONSTANT double precision := 30;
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

-- Rematch one activity against every segment of its sport whose start and end
-- its track comes near. Run after the activity's samples are written.
CREATE FUNCTION public.match_activity(p_activity_id bigint)
RETURNS integer
LANGUAGE plpgsql
VOLATILE
AS $$
DECLARE
  c_near_m CONSTANT double precision := 30;
  v_segment_id bigint;
  v_count integer := 0;
BEGIN
  -- Also clears efforts on segments the activity no longer comes near.
  DELETE FROM public.segment_efforts WHERE activity_id = p_activity_id;

  FOR v_segment_id IN
    SELECT s.id
    FROM public.activity_tracks t
    JOIN public.segments s ON s.sport = t.sport
    WHERE t.activity_id = p_activity_id
      AND ST_DWithin(t.geom::geography, ST_StartPoint(s.geom)::geography, c_near_m)
      AND ST_DWithin(t.geom::geography, ST_EndPoint(s.geom)::geography, c_near_m)
  LOOP
    v_count := v_count + public.match_efforts(v_segment_id, p_activity_id);
  END LOOP;

  RETURN v_count;
END;
$$;

-- Rematch one segment against every activity of its sport whose track comes
-- near both its start and its end. Run on save and after retuning thresholds.
CREATE FUNCTION public.match_segment(p_segment_id bigint)
RETURNS integer
LANGUAGE plpgsql
VOLATILE
AS $$
DECLARE
  c_near_m CONSTANT double precision := 30;
  v_activity_id bigint;
  v_count integer := 0;
BEGIN
  DELETE FROM public.segment_efforts WHERE segment_id = p_segment_id;

  FOR v_activity_id IN
    SELECT t.activity_id
    FROM public.segments s
    JOIN public.activity_tracks t ON t.sport = s.sport
    WHERE s.id = p_segment_id
      AND ST_DWithin(t.geom::geography, ST_StartPoint(s.geom)::geography, c_near_m)
      AND ST_DWithin(t.geom::geography, ST_EndPoint(s.geom)::geography, c_near_m)
  LOOP
    v_count := v_count + public.match_efforts(p_segment_id, v_activity_id);
  END LOOP;

  RETURN v_count;
END;
$$;

-- Save the stretch of an activity between two elapsed times (either order) as a
-- segment, match it against every activity, and return it. Tracked in Hasura as
-- a mutation; the client sends the chart's elapsed seconds, and the line is
-- built here from the full-resolution samples.
--
-- The argument names are the GraphQL API, so the body qualifies every column.
CREATE FUNCTION public.save_segment(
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
    array_agg(s.altitude_m ORDER BY s.recorded_at)
  INTO v_geom, v_points, v_altitudes
  FROM public.activity_samples s
  WHERE s.activity_id = save_segment.activity_id
    AND s.elapsed_s BETWEEN v_lo AND v_hi;

  IF v_points < 2 THEN
    RAISE EXCEPTION 'the selection has no GPS track';
  END IF;

  v_length := ST_Length(v_geom::geography);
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

-- Backfill: one track per activity that has samples.
SELECT public.refresh_activity_track(a.id)
FROM public.activities a
WHERE EXISTS (SELECT 1 FROM public.activity_samples s WHERE s.activity_id = a.id);
