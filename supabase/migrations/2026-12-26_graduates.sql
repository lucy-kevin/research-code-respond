-- Graduates of the 2026 bootcamp.
-- Adds three columns to fellows. Idempotent: safe to run more than once.
-- Run once in the Supabase SQL Editor BEFORE deploying the matching code,
-- because the site's fellow query selects these columns.

alter table public.fellows add column if not exists graduated boolean not null default false;
alter table public.fellows add column if not exists cohort text not null default '';
alter table public.fellows add column if not exists problem text not null default '';
