BEGIN;
INSERT INTO public.day_plans (date, note) VALUES (current_date, 'Rest');
INSERT INTO public.day_plans (date, effort) VALUES (current_date, 1);
INSERT INTO public.day_plans (date, sport, distance_m) VALUES (current_date, 'swimming', 1500);
INSERT INTO public.day_plans (date, sport, duration_min, effort, distance_m, elevation_gain_m)
VALUES (current_date, 'running', 45, 5, 8000, 0);
DO $$
DECLARE
  item record;
BEGIN
  FOR item IN SELECT * FROM (VALUES
    (NULL,NULL,NULL,NULL,NULL), ('running',0,NULL,NULL,NULL), ('hiking',6,NULL,NULL,NULL),
    ('cycling',NULL,0,NULL,NULL), ('strength',NULL,NULL,100,NULL), (NULL,NULL,NULL,100,NULL),
    ('swimming',NULL,NULL,NULL,100), ('running',NULL,NULL,0,NULL), ('skiing',NULL,NULL,NULL,-1)
  ) AS t(sport, effort, duration_min, distance_m, elevation_gain_m) LOOP
    BEGIN
      INSERT INTO public.day_plans (date,sport,effort,duration_min,distance_m,elevation_gain_m)
      VALUES (current_date,item.sport,item.effort,item.duration_min,item.distance_m,item.elevation_gain_m);
      RAISE EXCEPTION 'Invalid target accepted: %', item;
    EXCEPTION WHEN check_violation THEN NULL;
    END;
  END LOOP;
END;
$$;
ROLLBACK;
