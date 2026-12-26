INSERT INTO storage.buckets (id, max_upload_file_size, presigned_urls_enabled)
VALUES ('week-photos', 10485760, false);

CREATE TABLE public.week_photos (
  file_id uuid PRIMARY KEY REFERENCES storage.files(id) ON DELETE CASCADE,
  owner_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  season_id bigint NOT NULL REFERENCES public.seasons(id) ON DELETE RESTRICT,
  week date NOT NULL CHECK (extract(isodow FROM week) = 1),
  slot smallint NOT NULL CHECK (slot BETWEEN 1 AND 3),
  UNIQUE (owner_id, season_id, week, slot)
);

CREATE FUNCTION public.validate_week_photo() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  PERFORM 1 FROM storage.files WHERE id = NEW.file_id AND bucket_id = 'week-photos'
    AND uploaded_by_user_id = NEW.owner_id AND is_uploaded
    AND mime_type IN ('image/jpeg','image/png','image/webp','image/avif') FOR SHARE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Invalid weekly photo'; END IF;
  PERFORM 1 FROM public.seasons WHERE id = NEW.season_id
    AND NEW.week BETWEEN start_week AND end_week FOR SHARE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Photo week outside season'; END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER validate_week_photo BEFORE INSERT OR UPDATE ON public.week_photos
FOR EACH ROW EXECUTE FUNCTION public.validate_week_photo();

CREATE FUNCTION public.check_season_photos() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF EXISTS (SELECT 1 FROM public.week_photos WHERE season_id = OLD.id
             AND week NOT BETWEEN NEW.start_week AND NEW.end_week) THEN
    RAISE EXCEPTION 'Remove photos outside the new season first';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER check_season_photos BEFORE UPDATE OF start_week, end_week ON public.seasons
FOR EACH ROW EXECUTE FUNCTION public.check_season_photos();
