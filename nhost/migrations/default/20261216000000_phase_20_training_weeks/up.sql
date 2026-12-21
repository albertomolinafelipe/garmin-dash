-- Periods describe the block's overall purpose, not the contents of each week.
ALTER TABLE public.block_types RENAME TO training_periods;
ALTER TABLE public.training_blocks RENAME COLUMN block_type_id TO period_id;
ALTER INDEX public.training_blocks_type_idx RENAME TO training_blocks_period_idx;
ALTER TABLE public.training_blocks RENAME CONSTRAINT training_blocks_block_type_id_fkey TO training_blocks_period_id_fkey;

-- Keep custom periods and any legacy labels still used by a block. There is
-- no reliable mapping from e.g. a Recovery block to its surrounding period.
DELETE FROM public.training_periods p
WHERE p.name IN ('Build', 'Specific', 'Taper', 'Recovery')
  AND NOT EXISTS (SELECT 1 FROM public.training_blocks b WHERE b.period_id = p.id);

INSERT INTO public.training_periods (name) VALUES
  ('Transition'), ('Base'), ('Precompetition'), ('Competition')
ON CONFLICT (name) DO NOTHING;

-- Like weekly objectives, assignments belong to the calendar. The block is
-- determined by its non-overlapping date range, so resizing or deleting a
-- block never removes a week's plan. No row means the week is undecided.
CREATE TABLE public.training_weeks (
  start_week date PRIMARY KEY CHECK (extract(isodow FROM start_week) = 1),
  week_type text NOT NULL CHECK (week_type IN ('B', 'I', 'R', 'S', 'T', 'G'))
);

COMMENT ON COLUMN public.training_weeks.week_type IS
  'B Base, I Intensity, R Recovery, S Specificity, T Taper, G Goal';
