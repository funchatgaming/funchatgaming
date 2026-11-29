# FUNCHATGAMING — Supabase (Free)

## Create the project
1. Go to https://supabase.com/dashboard
2. Project name: `funchatgaming` · Plan: Free · Environment: Development
3. Region: closest to your users. Save the database password securely.

Free allowances (see https://supabase.com/pricing): 500 MB DB, 1 GB storage,
5 GB egress, 50K MAU, 500K Edge Function invocations. Free projects pause
after ~1 week of inactivity.

## Connect the app
1. Dashboard → Project Settings → API Keys → copy the Project URL and
   **publishable** key.
2. `cp .env.example .env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
3. Restart `npm run dev`. The Studio shows “Configured” in
   Admin → System Health.

## Security rules
- Publishable key in the browser is OK **only** with RLS enabled.
- Never expose the secret/service-role key in frontend code.
- OAuth secrets + token-encryption keys go in Edge Function secrets.
- No password submission / real login on GitHub Pages (static-only host).
