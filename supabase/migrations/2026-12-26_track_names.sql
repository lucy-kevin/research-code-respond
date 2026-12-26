-- Align stored fellow track names with the 2026 track list.
-- Idempotent: safe to run more than once. Run after 2026-12-26_graduates.sql.

update public.fellows set track = 'Frontend Web Development (React)'
  where track = 'Frontend Web Development';

update public.fellows set track = 'Backend Development'
  where track = 'Backend Engineering';
