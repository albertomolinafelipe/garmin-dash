INSERT INTO public.sports (value, label, sort_order)
SELECT 'mobility', 'Mobility', max(sort_order) + 1 FROM public.sports;
