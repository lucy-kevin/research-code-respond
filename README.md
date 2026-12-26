# Research Code Respond — website

The website for Research Code Respond (RCR), a youth-led and women-led
nonprofit research and technology studio in Kampala, Uganda.
Live site: https://researchcoderespond.org

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4,
framer-motion, lucide-react and Supabase.

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in the values (see README-ADMIN.md)
npm run dev                  # http://localhost:3000
```

The site works without Supabase: fellows, copy and posts fall back to the
built-in data in `src/data/`. The admin portal needs Supabase.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type-check |
| `npm test` | Unit tests (Node test runner via `tsx`) |

## Where things live

- `src/app/(site)/` — public pages (home, academy, pillars, partner, team, events, blog, contact).
- `src/components/` — page sections.
- `src/data/site-content.ts` — all default copy. Each section can be overridden in `/admin/content`.
- `src/data/fellows.ts` — built-in fellow data (the fallback when Supabase is not set up).
- `src/app/admin/` — admin portal (login, content, fellows, posts, messages, audience, audit, staff).
- `src/app/api/` — admin newsletter and staff routes, and the unsubscribe route.
- `src/lib/` — data access (`content.ts`), newsletter helpers, Supabase helpers.
- `supabase/schema.sql` — full database setup for a new project.
- `supabase/migrations/` — one-off changes for an existing project.
- `scripts/` — one-off jobs (fellow seed, blog seed, photo optimisation).
- `tests/` — unit tests.

## Editing content

Default copy lives in `src/data/site-content.ts`. Values saved in the admin
portal are stored in Supabase and shallow-merged over these defaults, per
section. An arrays field saved in the admin replaces the whole array, so
editing a section there can hide later changes to its defaults. Use
"Reset to defaults" in `/admin/content` to clear a saved section.

## Brand

The organisation is **Research Code Respond (RCR)**. Use that name and the
domain `researchcoderespond.org` throughout. The GitHub organisation is
`Research-Code-Resolve`; those repository links are kept as they are.

## Deployment

Deploy on Vercel. Set the environment variables from `.env.example` in the
project settings, then redeploy. See `README-ADMIN.md` for the Supabase and
newsletter setup.
