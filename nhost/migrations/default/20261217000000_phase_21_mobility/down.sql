-- Never discard plans or objectives to remove a referenced sport.
DELETE FROM public.sports WHERE value = 'mobility';
