-- Segments: stats helpers, activity_sport, matching and save_segment.
-- Run after migrations against a disposable database. All fixtures are rolled back.
--
-- Synthetic tracks are drawn in metres in UTM 31N (EPSG:32631) around an origin
-- in the Pyrenees, then transformed to 4326, so the shapes below read as plain
-- distances: x east, y north.
BEGIN;

-- A track in metres relative to the origin, as WGS84.
CREATE FUNCTION pg_temp.track(wkt text)
RETURNS geometry
LANGUAGE sql
AS $$
  SELECT ST_Transform(
    ST_Translate(ST_SetSRID(ST_GeomFromText(wkt), 32631), 430000, 4700000),
    4326
  );
$$;

-- A running activity following the metric track at p_speed m/s, one sample
-- every ~3 m. distance_m is the true cumulative distance (the watch smooths
-- its own), altitude climbs 5% along it, HR is 150. Optional: a p_pause_s stop
-- once p_pause_at_m is reached, and ±p_jitter_m of deterministic GPS noise.
CREATE FUNCTION pg_temp.load_activity(
  p_garmin_id bigint,
  wkt text,
  p_activity_type text DEFAULT 'running',
  p_speed double precision DEFAULT 3,
  p_pause_at_m double precision DEFAULT NULL,
  p_pause_s double precision DEFAULT 0,
  p_jitter_m double precision DEFAULT 0
)
RETURNS bigint
LANGUAGE plpgsql
AS $$
DECLARE
  v_id bigint;
  v_start timestamptz := '2001-01-01 00:00:00+00'::timestamptz
    + make_interval(days => (p_garmin_id % 1000)::int);
BEGIN
  INSERT INTO public.activities (garmin_activity_id, activity_type, start_time)
  VALUES (p_garmin_id, p_activity_type, v_start)
  RETURNING id INTO v_id;

  INSERT INTO public.activity_samples
    (activity_id, recorded_at, elapsed_s, hr, altitude_m, distance_m, geom)
  WITH pts AS (
    SELECT d.path[1] AS i, d.geom
    FROM ST_DumpPoints(
      ST_Segmentize(
        ST_Translate(ST_SetSRID(ST_GeomFromText(wkt), 32631), 430000, 4700000),
        3
      )
    ) d
  ),
  cum AS (
    SELECT
      i,
      geom,
      coalesce(sum(step) OVER (ORDER BY i), 0) AS dist
    FROM (
      SELECT i, geom, ST_Distance(geom, lag(geom) OVER (ORDER BY i)) AS step
      FROM pts
    ) x
  ),
  timed AS (
    SELECT
      i,
      geom,
      dist,
      dist / p_speed
        + CASE WHEN p_pause_at_m IS NOT NULL AND dist >= p_pause_at_m
            THEN p_pause_s ELSE 0 END AS t
    FROM cum
  )
  SELECT
    v_id,
    v_start + make_interval(secs => t),
    floor(t)::int,
    150,
    (100 + 0.05 * dist)::real,
    dist::real,
    ST_Transform(
      ST_Translate(geom, p_jitter_m * sin(i * 1.7), p_jitter_m * cos(i * 2.3)),
      4326
    )
  FROM timed;

  RETURN v_id;
END;
$$;

CREATE TEMP TABLE fixture (key text PRIMARY KEY, id bigint);

-- ---------------------------------------------------------------------------
-- climb_totals: the cumulativeClimb cases from samples.test.ts.
DO $$
DECLARE r record;
BEGIN
  SELECT * INTO r FROM public.climb_totals('{100,110,120,115,105,130}');
  IF r.ascent_m <> 45 OR r.descent_m <> 15 THEN
    RAISE EXCEPTION 'climb: expected 45/15, got %/%', r.ascent_m, r.descent_m;
  END IF;

  SELECT * INTO r FROM public.climb_totals('{100,101,100,101,100,101}');
  IF r.ascent_m <> 0 OR r.descent_m <> 0 THEN
    RAISE EXCEPTION 'climb: jitter counted, got %/%', r.ascent_m, r.descent_m;
  END IF;

  SELECT * INTO r FROM public.climb_totals('{100,100.5,101,101.5,102,102.5,103}');
  IF abs(r.ascent_m - 3) > 0.001 THEN
    RAISE EXCEPTION 'climb: slow climb gave %', r.ascent_m;
  END IF;

  SELECT * INTO r FROM public.climb_totals('{100,NULL,110,NULL}');
  IF r.ascent_m <> 10 THEN
    RAISE EXCEPTION 'climb: missing altitude gave %', r.ascent_m;
  END IF;

  SELECT * INTO r FROM public.climb_totals('{NULL,NULL}');
  IF r.ascent_m IS NOT NULL OR r.descent_m IS NOT NULL THEN
    RAISE EXCEPTION 'climb: no altitude should be NULL';
  END IF;
END
$$;

-- ---------------------------------------------------------------------------
-- sample_range_stats: the rangeStats cases from samples.test.ts.
INSERT INTO public.activities (garmin_activity_id, activity_type)
VALUES (9100000000001, 'running'), (9100000000002, 'running');
INSERT INTO fixture
SELECT 'stats', id FROM public.activities WHERE garmin_activity_id = 9100000000001;
INSERT INTO fixture
SELECT 'stats_no_hr', id FROM public.activities WHERE garmin_activity_id = 9100000000002;

INSERT INTO public.activity_samples (activity_id, recorded_at, elapsed_s, hr, altitude_m, distance_m)
SELECT f.id, '2001-01-01 00:00:00+00'::timestamptz + make_interval(secs => v.t), v.t, v.hr, v.z, v.d
FROM fixture f,
  (VALUES (0, 100, 100, 0), (300, 140, 150, 1000), (900, 160, 120, 2000))
    AS v(t, hr, z, d)
WHERE f.key = 'stats';

INSERT INTO public.activity_samples (activity_id, recorded_at, elapsed_s, distance_m)
SELECT f.id, '2001-01-01 00:00:00+00'::timestamptz + make_interval(secs => v.t), v.t, v.d
FROM fixture f, (VALUES (0, 0), (60, 1000)) AS v(t, d)
WHERE f.key = 'stats_no_hr';

DO $$
DECLARE
  v_id bigint := (SELECT id FROM fixture WHERE key = 'stats');
  v_t0 timestamptz := '2001-01-01 00:00:00+00';
  r record;
BEGIN
  SELECT * INTO r FROM public.sample_range_stats(v_id, v_t0, v_t0 + interval '900 s');
  IF r.distance_m <> 2000 OR r.ascent_m <> 50 OR r.descent_m <> 30 OR r.max_hr <> 160 THEN
    RAISE EXCEPTION 'stats: got %', r;
  END IF;
  -- 100 bpm for 300 s, 140 bpm for 600 s.
  IF abs(r.avg_hr - 380.0 / 3) > 0.01 THEN
    RAISE EXCEPTION 'stats: time-weighted HR gave %', r.avg_hr;
  END IF;

  SELECT * INTO r
  FROM public.sample_range_stats(v_id, v_t0 + interval '300 s', v_t0 + interval '300 s');
  IF r.avg_hr <> 140 THEN
    RAISE EXCEPTION 'stats: single point HR gave %', r.avg_hr;
  END IF;

  SELECT * INTO r FROM public.sample_range_stats(
    (SELECT id FROM fixture WHERE key = 'stats_no_hr'), v_t0, v_t0 + interval '60 s'
  );
  IF r.avg_hr IS NOT NULL OR r.max_hr IS NOT NULL OR r.ascent_m IS NOT NULL THEN
    RAISE EXCEPTION 'stats: no HR or altitude should be NULL, got %', r;
  END IF;
END
$$;

-- ---------------------------------------------------------------------------
-- activity_sport, mirroring categoryOf.
DO $$
DECLARE r record;
BEGIN
  FOR r IN
    SELECT * FROM (VALUES
      ('running', NULL, 'running'),
      ('trail_running', NULL, 'running'),
      ('treadmill_running', NULL, 'running'),
      ('indoor_running', NULL, 'running'),
      ('Running', NULL, 'running'),
      ('running', 'trail', 'running'),
      ('running', 'boulder', NULL),
      ('resort_skiing_snowboarding_ws', NULL, 'skiing'),
      ('backcountry_skiing', NULL, 'skiing'),
      ('skate_skiing_ws', NULL, 'skiing'),
      ('cross_country_skiing_ws', NULL, 'skiing'),
      ('hiking', NULL, NULL),
      ('walking', NULL, NULL),
      ('cycling', NULL, NULL),
      ('mountain_biking', NULL, NULL),
      ('lap_swimming', NULL, NULL),
      ('rock_climbing', NULL, NULL),
      ('indoor_climbing', 'route', NULL),
      ('strength_training', NULL, NULL),
      (NULL, NULL, NULL)
    ) AS c(activity_type, subtype, expected)
  LOOP
    IF public.activity_sport(r.activity_type, r.subtype) IS DISTINCT FROM r.expected THEN
      RAISE EXCEPTION 'activity_sport(%, %) = %, expected %', r.activity_type, r.subtype,
        public.activity_sport(r.activity_type, r.subtype), r.expected;
    END IF;
  END LOOP;
END
$$;

-- ---------------------------------------------------------------------------
-- Matching. Segment A: 1000 m due east from (0,0) to (1000,0).
INSERT INTO fixture VALUES
  ('source',   pg_temp.load_activity(9100000000010, 'LINESTRING(0 0, 1000 0)')),
  -- Starts before and ends after the segment.
  ('straight', pg_temp.load_activity(9100000000011, 'LINESTRING(-300 0, 1300 0)')),
  ('reverse',  pg_temp.load_activity(9100000000012, 'LINESTRING(1300 0, -300 0)')),
  -- Out along the segment, back on a road 200 m north, then the segment again.
  ('loop',     pg_temp.load_activity(9100000000013,
    'LINESTRING(-300 0, 1300 0, 1300 200, -300 200, -300 0, 1300 0)')),
  ('parallel', pg_temp.load_activity(9100000000014, 'LINESTRING(-300 60, 1300 60)')),
  ('noisy',    pg_temp.load_activity(9100000000015, 'LINESTRING(-300 0, 1300 0)',
    p_jitter_m => 10.6)),
  -- A two-minute stop 500 m in, 800 m from the track start.
  ('pause',    pg_temp.load_activity(9100000000016, 'LINESTRING(-300 0, 1300 0)',
    p_pause_at_m => 800, p_pause_s => 120)),
  -- The same route on skis: the wrong sport.
  ('skiing',   pg_temp.load_activity(9100000000017, 'LINESTRING(-300 0, 1300 0)',
    p_activity_type => 'backcountry_skiing'));

-- Segment B: a long approach then a switchback, 2880 m:
-- east 2500, north 40, west 150, north 40, east 150.
INSERT INTO fixture VALUES
  ('switchback_source', pg_temp.load_activity(9100000000020,
    'LINESTRING(0 1000, 2500 1000, 2500 1040, 2350 1040, 2350 1080, 2500 1080)')),
  -- Straight up the fall line from the first turn to the end: 2580 m, within
  -- the length tolerance and never more than 40 m off the line, but it skips
  -- the switchback.
  ('shortcut', pg_temp.load_activity(9100000000021,
    'LINESTRING(0 1000, 2500 1000, 2500 1080)'));

SELECT public.refresh_activity_track(id) FROM fixture WHERE key NOT LIKE 'stats%';

DO $$
DECLARE
  v_segment public.segments;
  v_switchback public.segments;
  v_source_s integer;
  v_n integer;
  e record;

  -- Efforts per fixture activity on a segment.
  efforts_of CONSTANT text := $q$
    SELECT count(*)::int FROM public.segment_efforts se
    JOIN fixture f ON f.id = se.activity_id
    WHERE se.segment_id = $1 AND f.key = $2
  $q$;
BEGIN
  SELECT max(elapsed_s) INTO v_source_s
  FROM public.activity_samples
  WHERE activity_id = (SELECT id FROM fixture WHERE key = 'source');

  -- Either order of the elapsed range.
  SELECT * INTO v_segment FROM public.save_segment(
    (SELECT id FROM fixture WHERE key = 'source'), v_source_s, 0, '  Test segment  '
  );

  IF v_segment.name <> 'Test segment' OR v_segment.sport <> 'running' THEN
    RAISE EXCEPTION 'save_segment: got %', v_segment;
  END IF;
  IF abs(v_segment.length_m - 1000) > 5 THEN
    RAISE EXCEPTION 'save_segment: length %', v_segment.length_m;
  END IF;
  IF abs(v_segment.elevation_delta_m - 50) > 0.5 OR abs(v_segment.elevation_gain_m - 50) > 2 THEN
    RAISE EXCEPTION 'save_segment: delta % gain %',
      v_segment.elevation_delta_m, v_segment.elevation_gain_m;
  END IF;

  FOR e IN
    SELECT * FROM (VALUES
      ('source', 1), ('straight', 1), ('reverse', 0), ('loop', 2),
      ('parallel', 0), ('noisy', 1), ('pause', 1), ('skiing', 0), ('shortcut', 0)
    ) AS x(key, expected)
  LOOP
    EXECUTE efforts_of INTO v_n USING v_segment.id, e.key;
    IF v_n <> e.expected THEN
      RAISE EXCEPTION 'segment A, %: % efforts, expected %', e.key, v_n, e.expected;
    END IF;
  END LOOP;

  -- 1000 m at 3 m/s, and the same with the stop counted.
  SELECT se.* INTO e FROM public.segment_efforts se JOIN fixture f ON f.id = se.activity_id
  WHERE se.segment_id = v_segment.id AND f.key = 'straight';
  IF abs(e.elapsed_s - 333) > 2 OR abs(e.distance_m - 1000) > 5 OR e.avg_hr <> 150
     OR e.max_hr <> 150 OR abs(e.ascent_m - 50) > 2 THEN
    RAISE EXCEPTION 'straight effort: %', e;
  END IF;

  SELECT se.* INTO e FROM public.segment_efforts se JOIN fixture f ON f.id = se.activity_id
  WHERE se.segment_id = v_segment.id AND f.key = 'pause';
  IF abs(e.elapsed_s - 453) > 2 THEN
    RAISE EXCEPTION 'paused effort: % s, expected ~453', e.elapsed_s;
  END IF;

  -- The two laps of the loop do not overlap.
  IF EXISTS (
    SELECT 1 FROM public.segment_efforts a JOIN public.segment_efforts b
      ON a.segment_id = b.segment_id AND a.activity_id = b.activity_id AND a.id < b.id
    WHERE a.segment_id = v_segment.id
      AND tstzrange(a.started_at, a.ended_at) && tstzrange(b.started_at, b.ended_at)
  ) THEN
    RAISE EXCEPTION 'overlapping efforts';
  END IF;

  -- Rematching from either side is idempotent.
  PERFORM public.match_activity((SELECT id FROM fixture WHERE key = 'loop'));
  PERFORM public.match_segment(v_segment.id);
  EXECUTE efforts_of INTO v_n USING v_segment.id, 'loop';
  IF v_n <> 2 THEN
    RAISE EXCEPTION 'rematch changed the loop to % efforts', v_n;
  END IF;

  -- Segment B and the shortcut: only the coverage check rejects it.
  SELECT * INTO v_switchback FROM public.save_segment(
    (SELECT id FROM fixture WHERE key = 'switchback_source'),
    0, 100000, 'Switchback'
  );
  IF abs(v_switchback.length_m - 2880) > 10 THEN
    RAISE EXCEPTION 'switchback length %', v_switchback.length_m;
  END IF;
  EXECUTE efforts_of INTO v_n USING v_switchback.id, 'shortcut';
  IF v_n <> 0 THEN
    RAISE EXCEPTION 'the shortcut matched the switchback';
  END IF;
  EXECUTE efforts_of INTO v_n USING v_switchback.id, 'switchback_source';
  IF v_n <> 1 THEN
    RAISE EXCEPTION 'the switchback did not match its own source';
  END IF;

  -- Deleting a segment takes its efforts with it.
  DELETE FROM public.segments WHERE id = v_switchback.id;
  IF EXISTS (SELECT 1 FROM public.segment_efforts WHERE segment_id = v_switchback.id) THEN
    RAISE EXCEPTION 'efforts survived their segment';
  END IF;

  -- Deleting the source activity keeps the segment.
  DELETE FROM public.activities WHERE id = (SELECT id FROM fixture WHERE key = 'source');
  IF (SELECT source_activity_id FROM public.segments WHERE id = v_segment.id) IS NOT NULL THEN
    RAISE EXCEPTION 'source_activity_id was not cleared';
  END IF;
END
$$;

-- ---------------------------------------------------------------------------
-- save_segment rejections.
DO $$
BEGIN
  BEGIN
    PERFORM public.save_segment((SELECT id FROM fixture WHERE key = 'straight'), 0, 30, 'Short');
    RAISE EXCEPTION 'a segment under 200 m was accepted';
  EXCEPTION WHEN check_violation THEN NULL;
  END;

  INSERT INTO public.activities (garmin_activity_id, activity_type)
  VALUES (9100000000030, 'cycling');
  BEGIN
    PERFORM public.save_segment(
      (SELECT id FROM public.activities WHERE garmin_activity_id = 9100000000030), 0, 600, 'Bike'
    );
    RAISE EXCEPTION 'a cycling segment was accepted';
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM NOT LIKE 'segments can only be saved%' THEN RAISE; END IF;
  END;
END
$$;

ROLLBACK;
