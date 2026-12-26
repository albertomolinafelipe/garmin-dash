BEGIN;
DO $$
DECLARE
  athlete uuid := (SELECT id FROM auth.users LIMIT 1);
  season bigint;
  photo uuid;
  n integer;
BEGIN
  IF athlete IS NULL THEN RAISE EXCEPTION 'Create a test user first'; END IF;
  INSERT INTO public.seasons(name,start_week,end_week) VALUES ('Test', '2099-01-05','2099-01-19') RETURNING id INTO season;
  FOR n IN 1..4 LOOP
    INSERT INTO storage.files(bucket_id, uploaded_by_user_id, mime_type, is_uploaded)
    VALUES ('week-photos',athlete,'image/jpeg',true) RETURNING id INTO photo;
    IF n < 4 THEN
      INSERT INTO public.week_photos VALUES(photo,athlete,season,'2099-01-05',n);
    END IF;
  END LOOP;
  BEGIN
    INSERT INTO public.week_photos VALUES(photo,athlete,season,'2099-01-05',1);
    RAISE EXCEPTION 'Duplicate slot accepted';
  EXCEPTION WHEN unique_violation THEN NULL; END;
  BEGIN
    INSERT INTO public.week_photos VALUES(photo,athlete,season,'2099-01-05',4);
    RAISE EXCEPTION 'Fourth slot accepted';
  EXCEPTION WHEN check_violation THEN NULL; END;
  BEGIN
    INSERT INTO public.week_photos VALUES(photo,gen_random_uuid(),season,'2099-01-12',1);
    RAISE EXCEPTION 'Wrong owner accepted';
  EXCEPTION WHEN raise_exception THEN IF SQLERRM <> 'Invalid weekly photo' THEN RAISE; END IF; END;
  BEGIN
    INSERT INTO public.week_photos VALUES(photo,athlete,season,'2099-01-26',1);
    RAISE EXCEPTION 'Invalid week accepted';
  EXCEPTION WHEN raise_exception THEN IF SQLERRM <> 'Photo week outside season' THEN RAISE; END IF; END;
  DELETE FROM storage.files WHERE id IN (SELECT file_id FROM public.week_photos WHERE season_id=season);
  DELETE FROM public.seasons WHERE id=season;
END $$;
ROLLBACK;
