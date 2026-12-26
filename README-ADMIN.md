# RCR Admin Portal — Setup Guide

The site reads content from Supabase when it is configured and falls back
to the built-in data in `src/data/` when it is not, so the site keeps
working before these steps are done.

## 1. Create the Supabase project (once)

1. Go to [supabase.com](https://supabase.com) → **New project**.
2. Open **SQL Editor → New query**.
   - **New project:** paste all of `supabase/schema.sql` and run it.
   - **Existing project:** run each file in `supabase/migrations/` in date
     order instead (they are idempotent). Take a backup first.
3. Open **Authentication → Users → Add user** and create the first admin
   login. Running `schema.sql` on an empty project makes every existing
   login an admin; after that, staff are managed in `/admin/staff`.
4. Open **Project Settings → API** and copy the Project URL, the anon key
   and the service_role key.

## 2. Configure the site

Copy `.env.example` to `.env.local` and fill it in. The file documents each
variable. On **Vercel**, add the same variables under
**Project → Settings → Environment Variables**, then redeploy.

Never commit `.env.local`. The service_role key is server-only.

## 3. Load the fellows (once)

```
npx tsx scripts/seed.ts
```

This uploads every fellow in `src/data/fellows.ts` (68 entries at the time
of writing) and their photos from `public/fellows/` (50 files) into Supabase,
including the graduate flags. It refuses to run if the table already has
rows, so it cannot create duplicates.

## 4. Set up the newsletter (before emailing subscribers)

1. Create a free account at [resend.com](https://resend.com) and verify the
   `researchcoderespond.org` domain.
2. Set `RESEND_API_KEY`, `NEWSLETTER_FROM` (for example
   `Research Code Respond <news@researchcoderespond.org>`) and
   `NEWSLETTER_SECRET` (a long random string) in `.env.local` and on Vercel.
3. Do not change `NEWSLETTER_SECRET` after emails have gone out: every
   unsubscribe link already sent would stop working.

Sending is resumable. If Resend fails part-way, the portal reports how many
were sent. Send again and people already emailed are skipped.

## 5. Use the portal

- Visit **/admin** and sign in.
- **Fellows**: add, edit or remove fellows, upload photos, star homepage
  fellows, and tick **Graduate of the 2026 bootcamp** to list them in
  "Our graduates". The **Community problem worked on** field is shown with
  each graduate.
- **Content**: edit the copy of each page section. Public pages refresh
  within 60 seconds.
- **Posts**: write blog posts, publish them, then email subscribers.
- **Messages / Audience / Audit / Staff**: as their names suggest. Only
  admins can manage staff.

## Notes

- The service_role key is used only by the seed script, the staff API and
  the unsubscribe confirmation. The browser never sees it.
- Removing a user from Supabase Authentication revokes their access. Removing
  them from **Staff** in the portal also removes their login.
- Unsubscribe is two steps: the email link opens a confirmation page, and the
  button on that page removes the subscriber. Email scanners cannot
  unsubscribe people by loading the link.
- Public forms (contact, newsletter, event registration) have a hidden
  honeypot field. Contact messages are limited to 3 per email address per hour.
