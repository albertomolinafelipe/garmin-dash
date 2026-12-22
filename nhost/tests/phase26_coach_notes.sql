-- Run in an isolated migrated test database with at least two auth users.
BEGIN;
DO $$
DECLARE
  a uuid; b uuid; who json; snapshot jsonb; first_note public.coach_notes;
BEGIN
  SELECT id INTO STRICT a FROM auth.users ORDER BY id LIMIT 1;
  SELECT id INTO STRICT b FROM auth.users WHERE id <> a LIMIT 1;
  DELETE FROM public.coach_notes WHERE user_id IN (a,b);
  who := json_build_object('x-hasura-user-id',a);
  SELECT * INTO STRICT first_note FROM public.apply_coach_notes(who, '[]',
    '[{"op":"add","type":"decision","title":"Base","body":"Build slowly"}]');
  ASSERT first_note.user_id = a AND NOT first_note.flagged;
  UPDATE public.coach_notes SET flagged = true WHERE id = first_note.id;
  snapshot := jsonb_build_array(to_jsonb(first_note));
  BEGIN
    PERFORM public.apply_coach_notes(who, snapshot, '[]');
    RAISE EXCEPTION 'Stale flags accepted';
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM <> 'Coach notes changed. Preview again.' THEN RAISE; END IF;
  END;
  BEGIN
    PERFORM public.apply_coach_notes(json_build_object('x-hasura-user-id',b), '[]',
      jsonb_build_array(jsonb_build_object('op','remove','id',first_note.id)));
    RAISE EXCEPTION 'Cross-account removal accepted';
  EXCEPTION WHEN no_data_found THEN NULL;
  END;
  SELECT jsonb_agg(n) INTO snapshot FROM public.coach_notes n WHERE user_id = a;
  PERFORM public.apply_coach_notes(who, snapshot, jsonb_build_array(jsonb_build_object(
    'op','edit','id',first_note.id,'type','observation','title','Progress','body','More consistent')));
  ASSERT EXISTS (SELECT FROM public.coach_notes WHERE id = first_note.id AND flagged
    AND title = 'Progress' AND created_at = first_note.created_at AND updated_at > first_note.updated_at);
  SELECT jsonb_agg(n) INTO snapshot FROM public.coach_notes n WHERE user_id = a;
  BEGIN
    PERFORM public.apply_coach_notes(who, snapshot, jsonb_build_array(
      jsonb_build_object('op','remove','id',first_note.id),
      '{"op":"add","type":"question","title":"No","body":"Invalid"}'::jsonb));
    RAISE EXCEPTION 'Invalid type accepted';
  EXCEPTION WHEN check_violation THEN NULL;
  END;
  ASSERT EXISTS (SELECT FROM public.coach_notes WHERE id = first_note.id);
  PERFORM public.apply_coach_notes(who, snapshot, jsonb_build_array(jsonb_build_object('op','remove','id',first_note.id)));
  ASSERT NOT EXISTS (SELECT FROM public.coach_notes WHERE user_id = a);
END;
$$;
ROLLBACK;
