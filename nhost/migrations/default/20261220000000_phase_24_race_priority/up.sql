-- NULL is undecided, not a training race. Leave existing races unranked.
ALTER TABLE public.races
  ADD COLUMN priority text CHECK (priority IN ('A', 'B', 'C'));
