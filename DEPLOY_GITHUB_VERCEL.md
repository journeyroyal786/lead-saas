# GitHub + Vercel deployment guide

This starter uses Next.js and Supabase. Vercel hosts the web application and API routes. Background extraction workers (BullMQ/Redis) are **not run as long-lived processes on Vercel**; deploy the worker separately to a VPS or worker host if/when you enable queue processing.

## 1. Prepare Supabase
1. Create a Supabase project.
2. Open **SQL Editor** and run `supabase/schema.sql`.
3. From **Project Settings → API**, copy the Project URL, anon/public key, and service-role key.
4. Keep the service-role key secret. Never expose it in client-side code or commit it to GitHub.

## 2. Configure locally
1. Copy `.env.example` to `.env.local`.
2. Fill the values below (use your own secrets):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `API_INGEST_KEY`
3. Run `npm install`, then `npm run dev`.
4. Open `http://localhost:3000`.

## 3. Push to GitHub
1. Create a new private GitHub repository.
2. Upload/push this project root (the folder containing `package.json`).
3. Ensure `.env.local` is not tracked. `.gitignore` excludes local env files.

Example commands:
```bash
git init
git add .
git commit -m "Initial lead intelligence app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

## 4. Deploy on Vercel
1. Sign in to Vercel and select **Add New → Project**.
2. Import your GitHub repository.
3. Framework preset should detect **Next.js**. Keep the root directory at the project root.
4. Add the environment variables from `.env.example` in **Project → Settings → Environment Variables**. Add them to Production, Preview, and Development as appropriate.
5. Click **Deploy**. Later pushes to the connected branch trigger deployments.
6. Check `https://YOUR-DEPLOYMENT.vercel.app/api/health` for the health response.

## 5. Important environment notes
- `NEXT_PUBLIC_*` variables are public and are embedded for browser use. Never put secrets in them.
- `SUPABASE_SERVICE_ROLE_KEY` must only be used in server-side code.
- Set a long random `API_INGEST_KEY`; requests to the ingestion endpoint must send it as `x-api-key` when configured.
- Add any provider API keys only after you implement and enable their respective adapters.

## Current project status / production checklist
This ZIP is a starter scaffold, not a finished extraction service. Provider connectors, crawling/queue processing, user authentication, tenant authorization, and restrictive Supabase RLS policies still need implementation and security review. Do not use it with real customer/contact data or enable public access until these items are complete.

- [ ] Implement Supabase Auth and organization membership checks
- [ ] Add restrictive RLS policies for every tenant-scoped table
- [ ] Ensure server routes validate the caller and tenant before service-role writes
- [ ] Implement approved source adapters and their terms/permissions checks
- [ ] Add contact verification and consent/marketing eligibility rules
- [ ] Add rate limits, audit logs, error monitoring, and retention controls
- [ ] Deploy queue worker separately from Vercel (only if queue jobs are enabled)
