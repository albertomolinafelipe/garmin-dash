-- Never drop the links to objects that still need deletion via Storage.
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM storage.files WHERE bucket_id = 'week-photos') THEN
    RAISE EXCEPTION 'Empty week-photos via Nhost Storage before rollback';
  END IF;
END $$;

DROP TRIGGER check_season_photos ON public.seasons;
DROP FUNCTION public.check_season_photos();
DROP TABLE public.week_photos;
DROP FUNCTION public.validate_week_photo();
DELETE FROM storage.buckets WHERE id = 'week-photos';
