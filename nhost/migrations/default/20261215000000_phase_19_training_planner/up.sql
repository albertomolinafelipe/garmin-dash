-- Both endpoints are inclusive ISO-week Mondays. Equal endpoints mean one week.
CREATE TABLE public.seasons (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL CHECK (btrim(name) <> ''),
  description text,
  start_week date NOT NULL,
  end_week date NOT NULL,
  CONSTRAINT seasons_valid_weeks CHECK (
    extract(isodow FROM start_week) = 1 AND extract(isodow FROM end_week) = 1
    AND start_week <= end_week
  )
);

CREATE TABLE public.block_types (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE CHECK (btrim(name) <> '')
);

INSERT INTO public.block_types (name) VALUES
  ('Base'), ('Build'), ('Specific'), ('Taper'), ('Recovery');

CREATE TABLE public.training_blocks (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  season_id bigint NOT NULL REFERENCES public.seasons(id) ON DELETE CASCADE,
  block_type_id bigint NOT NULL REFERENCES public.block_types(id) ON DELETE RESTRICT,
  name text NOT NULL CHECK (btrim(name) <> ''),
  intention text,
  start_week date NOT NULL,
  end_week date NOT NULL,
  CONSTRAINT training_blocks_valid_weeks CHECK (
    extract(isodow FROM start_week) = 1 AND extract(isodow FROM end_week) = 1
    AND start_week <= end_week
  ),
  -- One shared calendar: even blocks in different seasons cannot share a week.
  CONSTRAINT training_blocks_no_overlap EXCLUDE USING gist (
    daterange(start_week, end_week, '[]') WITH &&
  )
);

CREATE INDEX training_blocks_season_idx ON public.training_blocks (season_id);
CREATE INDEX training_blocks_type_idx ON public.training_blocks (block_type_id);

CREATE FUNCTION public.check_training_block_weeks() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  -- Serialize against concurrent season resizes until this block is committed.
  PERFORM 1 FROM public.seasons
    WHERE id = NEW.season_id AND start_week <= NEW.start_week AND end_week >= NEW.end_week
    FOR SHARE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Training block must fit within its season' USING ERRCODE = '23514';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER check_training_block_weeks
BEFORE INSERT OR UPDATE OF season_id, start_week, end_week ON public.training_blocks
FOR EACH ROW EXECUTE FUNCTION public.check_training_block_weeks();

CREATE FUNCTION public.check_season_weeks() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM public.training_blocks WHERE season_id = OLD.id
      AND (start_week < NEW.start_week OR end_week > NEW.end_week)
  ) THEN
    RAISE EXCEPTION 'Season must contain all its training blocks' USING ERRCODE = '23514';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER check_season_weeks
BEFORE UPDATE OF start_week, end_week ON public.seasons
FOR EACH ROW EXECUTE FUNCTION public.check_season_weeks();
