-- Phase 19 has no place to store independent weekly assignments.
DROP TABLE public.training_weeks;

DELETE FROM public.training_periods p
WHERE p.name IN ('Transition', 'Precompetition', 'Competition')
  AND NOT EXISTS (SELECT 1 FROM public.training_blocks b WHERE b.period_id = p.id);

INSERT INTO public.training_periods (name) VALUES
  ('Base'), ('Build'), ('Specific'), ('Taper'), ('Recovery')
ON CONFLICT (name) DO NOTHING;

ALTER TABLE public.training_blocks RENAME CONSTRAINT training_blocks_period_id_fkey TO training_blocks_block_type_id_fkey;
ALTER INDEX public.training_blocks_period_idx RENAME TO training_blocks_type_idx;
ALTER TABLE public.training_blocks RENAME COLUMN period_id TO block_type_id;
ALTER TABLE public.training_periods RENAME TO block_types;
