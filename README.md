# Metis — Calorie & Nutrition Tracker

Track calories, macros, water, and workouts in seconds. Scan any barcode for instant nutrition facts from Open Food Facts, set personalized goals, and save favorites for one-tap logging.

## Stack

- **Framework**: [vinext](https://github.com/cloudflare/vinext) on [Vite](https://vite.dev) (Next.js-compatible App Router on Cloudflare Workers)
- **Database**: Cloudflare D1 via Drizzle ORM (`drizzle-orm/d1`)
- **Auth**: [Better Auth](https://better-auth.com) with the Drizzle adapter (email/password)
- **UI**: React 19, Tailwind CSS 4, Radix UI, Recharts
- **Hosting**: Cloudflare Worker `metis` at https://metis.nandan.fyi

## Getting Started

```bash
pnpm install
cp .dev.vars.example .dev.vars   # then set BETTER_AUTH_SECRET
pnpm exec cf d1 migrations apply 88a3a3ef-35a2-45d0-b201-1dc45e6d0ad2 --local
pnpm dev:vinext                  # http://localhost:3001
```

## Database migrations

Schema lives in `lib/db/schema.ts`. SQL migrations live in `migrations/` and are generated with Drizzle Kit:

```bash
pnpm exec drizzle-kit generate --name <migration-name>
```

Apply migrations with the Cloudflare CLI (the Worker config declares the D1 binding as `DB`):

```bash
# Local development (state in .cloudflare/state)
pnpm exec cf d1 migrations apply 88a3a3ef-35a2-45d0-b201-1dc45e6d0ad2 --local

# Remote database
pnpm exec cf d1 migrations apply 88a3a3ef-35a2-45d0-b201-1dc45e6d0ad2
```

## Scripts

```bash
pnpm dev:vinext    # Local Worker dev server (port 3001)
pnpm build:vinext  # Build the Worker
pnpm start:vinext  # Preview the built Worker locally
pnpm typecheck     # Generate Worker/route types and run tsc
pnpm lint          # ESLint
```

## Deploy

Worker secret required: `BETTER_AUTH_SECRET` (declared in `cloudflare.config.ts` with `bindings.secret()`).
`BETTER_AUTH_URL` is configured from the Worker mode: `https://metis.nandan.fyi` in production and
`http://localhost:3000` in development. Apply any new D1 migrations before deploying.

```bash
pnpm exec cf auth login
pnpm exec cf deploy
```
