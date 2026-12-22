-- Register a role, not a login. Assign it only to a dedicated coach account.
-- The coach's GraphQL permissions are defined in the Hasura table metadata.
INSERT INTO auth.roles (role) VALUES ('coach');
