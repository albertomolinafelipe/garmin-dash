CREATE TABLE public.coach_notes (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('decision', 'observation')),
  title text NOT NULL CHECK (title ~ '[^[:space:]]'),
  body text NOT NULL CHECK (body ~ '[^[:space:]]'),
  flagged boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX coach_notes_feed_idx ON public.coach_notes (user_id, flagged DESC, updated_at DESC, id DESC);

-- Hasura supplies the authenticated session, never the patch author. Serialize
-- recaps per account, including when there are no notes yet. Check the reviewed
-- versions under row locks so a concurrent flag/edit cannot be silently lost.
CREATE FUNCTION public.apply_coach_notes(hasura_session json, expected jsonb, changes jsonb)
RETURNS SETOF public.coach_notes LANGUAGE plpgsql VOLATILE AS $$
DECLARE
  owner_id uuid := (hasura_session ->> 'x-hasura-user-id')::uuid;
  item jsonb;
  saved public.coach_notes;
BEGIN
  IF owner_id IS NULL OR jsonb_typeof(expected) IS DISTINCT FROM 'array'
     OR jsonb_typeof(changes) IS DISTINCT FROM 'array' THEN
    RAISE EXCEPTION 'Invalid coach recap';
  END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended('coach_notes:' || owner_id::text, 0));
  PERFORM 1 FROM public.coach_notes WHERE user_id = owner_id ORDER BY id FOR UPDATE;
  IF EXISTS (
    SELECT FROM (SELECT id, updated_at, flagged FROM public.coach_notes WHERE user_id = owner_id) n
    FULL JOIN jsonb_to_recordset(expected) AS e(id bigint, updated_at timestamptz, flagged boolean) USING (id)
    WHERE n.id IS NULL OR e.id IS NULL OR n.updated_at IS DISTINCT FROM e.updated_at
       OR n.flagged IS DISTINCT FROM e.flagged
  ) THEN
    RAISE EXCEPTION 'Coach notes changed. Preview again.';
  END IF;
  FOR item IN SELECT value FROM jsonb_array_elements(changes) LOOP
    CASE item->>'op'
      WHEN 'add' THEN
        INSERT INTO public.coach_notes (user_id, type, title, body)
        VALUES (owner_id, item->>'type', item->>'title', item->>'body') RETURNING * INTO saved;
      WHEN 'edit' THEN
        UPDATE public.coach_notes SET type = item->>'type', title = item->>'title',
          body = item->>'body', updated_at = clock_timestamp()
        WHERE user_id = owner_id AND id = (item->>'id')::bigint RETURNING * INTO STRICT saved;
      WHEN 'remove' THEN
        DELETE FROM public.coach_notes WHERE user_id = owner_id AND id = (item->>'id')::bigint
          RETURNING * INTO STRICT saved;
      ELSE RAISE EXCEPTION 'Invalid coach note operation';
    END CASE;
    RETURN NEXT saved;
  END LOOP;
END;
$$;
