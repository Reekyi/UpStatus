-- Dedicated repository administrator capability for Ricardo.
-- Production canonical users.id for Ricardo was verified as 2 before this migration.
ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS can_manage_all_repositories boolean NOT NULL DEFAULT false;

UPDATE public.users
SET can_manage_all_repositories = false
WHERE id <> 2 OR name <> 'Ricardo';

UPDATE public.users
SET can_manage_all_repositories = true
WHERE id = 2 AND name = 'Ricardo';

DO $$
BEGIN
  IF (SELECT count(*) FROM public.users WHERE can_manage_all_repositories = true) <> 1
     OR NOT EXISTS (SELECT 1 FROM public.users WHERE id = 2 AND name = 'Ricardo' AND can_manage_all_repositories = true) THEN
    RAISE EXCEPTION 'Repository-admin migration safety check failed: Ricardo canonical user id 2 must be the only enabled account.';
  END IF;
END $$;

ALTER TABLE public.users
  ADD CONSTRAINT users_repository_admin_identity_check
  CHECK (NOT can_manage_all_repositories OR (id = 2 AND name = 'Ricardo'));
