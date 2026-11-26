# LIE — Lead Intelligence & Enrichment SaaS

UAE-first, multi-tenant lead intelligence platform starter. It supports business discovery through authorized APIs/data providers, website enrichment on permitted sites, CSV imports, verification adapters, lead scoring, compliance controls, and CRM exports.

## Included
- Next.js App Router + TypeScript + Tailwind dashboard
- Supabase Postgres schema with tenant-oriented RLS
- API endpoint for lead ingestion
- CSV import helper
- BullMQ worker skeleton for enrichment jobs
- Provider adapter interfaces (discovery, enrichment, email verification, phone validation)
- Deterministic lead score and contact confidence helpers
- Suppression/consent model
- Docker Compose for Redis
- Deployment notes for Vercel + worker VPS

## Important
Connect only APIs, licensed providers, user-authorized data, and sources whose terms permit your intended use. This project does **not** include social-profile scraping, bypasses, CAPTCHA evasion, or personal-contact guessing. Public availability alone is not proof that marketing outreach is lawful.

## Quick start
1. Copy `.env.example` to `.env.local` and fill credentials.
2. Create a Supabase project; run `supabase/schema.sql` in SQL Editor.
3. Install: `npm install`
4. Run: `npm run dev`
5. Redis worker: `docker compose up -d redis`, then in a second terminal `npm run worker`.

## Environment
See `.env.example`. Never commit secrets.

## Deploy
- Frontend/API: Vercel
- Database/Auth: Supabase
- Worker: VPS with Node.js 20+, Docker Redis or managed Redis
- Set environment variables in each environment.
- Run database migrations before deploying.

## MVP boundaries
The dashboard and schema are ready for extension. Provider-specific API adapters require credentials and vendor-specific implementation. The worker currently processes queued jobs with a safe demo handler; replace it with a connector after reviewing provider terms and data-processing obligations.

## API
`POST /api/leads` accepts JSON `{ leads: [...] }` or a single `{ lead: {...} }`.
Required: `business_name`. Optional fields are validated and normalized. Requires `API_INGEST_KEY` in the request header `x-api-key` when configured.

`GET /api/health` returns application health.

## Suggested build sequence
1. Supabase auth and organization onboarding.
2. CSV import wizard and source provenance.
3. Authorized discovery provider adapters.
4. Website enrichment and verification providers.
5. Job queue + retry policies.
6. AI analysis and evidence-grounded scoring.
7. CRM integrations, billing and compliance review.

## Deploy using GitHub + Vercel
See [`DEPLOY_GITHUB_VERCEL.md`](./DEPLOY_GITHUB_VERCEL.md) for the full deployment walkthrough, Supabase setup, environment variables, and production checklist.
