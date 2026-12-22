-- One persistent Markdown briefing per account. Updates are independent so the
-- athlete can start a log without filling in the profile first.
CREATE TABLE public.athlete_profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  about text NOT NULL DEFAULT ''
);

CREATE TABLE public.athlete_updates (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  date date NOT NULL,
  body text NOT NULL CHECK (body ~ '[^[:space:]]')
);

-- Several entries on the same day are valid; newest first, even after edits.
CREATE INDEX athlete_updates_feed_idx ON public.athlete_updates (user_id, date DESC, id DESC);
