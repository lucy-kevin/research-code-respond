-- Newsletter send log, per-address message rate limit, and audit minimisation.
-- Idempotent: safe to run more than once. Take a backup before running on
-- the live project.

-- 1. Send log: one row per (post, subscriber) once Resend has accepted the email.
--    Lets a failed send resume without emailing people twice.
create table if not exists public.newsletter_sends (
  post_id uuid not null references public.posts(id) on delete cascade,
  email text not null,
  sent_at timestamptz not null default now(),
  primary key (post_id, email)
);

alter table public.newsletter_sends enable row level security;

drop policy if exists "Staff can read send log" on public.newsletter_sends;
create policy "Staff can read send log"
  on public.newsletter_sends for select to authenticated
  using (public.staff_role() is not null);

drop policy if exists "Editors can record sends" on public.newsletter_sends;
create policy "Editors can record sends"
  on public.newsletter_sends for insert to authenticated
  with check (public.staff_role() in ('admin', 'editor'));

-- 2. Rate limit: at most 3 contact messages per address per hour.
--    (Per-address, because the database cannot see the sender's IP.)
create or replace function public.limit_message_rate()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  if (
    select count(*) from public.messages
    where lower(email) = lower(new.email)
      and created_at > now() - interval '1 hour'
  ) >= 3 then
    raise exception 'Too many messages from this address. Please try again later.'
      using errcode = 'P0001';
  end if;
  return new;
end;
$$;

drop trigger if exists limit_messages on public.messages;
create trigger limit_messages
  before insert on public.messages
  for each row execute function public.limit_message_rate();

-- 3. Audit minimisation: keep who changed what, but not the personal details
--    of contact messages, subscribers or event registrations.
create or replace function public.log_audit()
returns trigger
language plpgsql security definer set search_path = public
as $$
declare
  rec jsonb;
begin
  rec := case when tg_op = 'DELETE' then to_jsonb(old) else to_jsonb(new) end;
  insert into public.audit_log (actor_id, actor_email, action, table_name, record_id, details)
  values (
    auth.uid(),
    coalesce(auth.jwt() ->> 'email', 'public'),
    lower(tg_op),
    tg_table_name,
    coalesce(rec ->> 'id', rec ->> 'key', rec ->> 'user_id', ''),
    case
      when tg_table_name in ('messages', 'subscribers', 'event_registrations') then null
      when tg_op = 'UPDATE'
        then jsonb_build_object('old', to_jsonb(old), 'new', to_jsonb(new))
      else rec
    end
  );
  return case when tg_op = 'DELETE' then old else new end;
end;
$$;
