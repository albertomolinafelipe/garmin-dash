-- Never silently revoke an account's role or change its default on rollback.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM auth.users WHERE default_role = 'coach')
     OR EXISTS (SELECT 1 FROM auth.user_roles WHERE role = 'coach') THEN
    RAISE EXCEPTION 'Unassign the coach role from all accounts before rolling back';
  END IF;
END;
$$;

DELETE FROM auth.roles WHERE role = 'coach';
