# FUNCHATGAMING — Creator Studio

Creator studio for gaming creators — videos, Shorts, live streams, analytics and socials in one polished workspace.

> **Phase 1:** Static frontend prototype with clearly labelled demo data. No real logins, uploads, publishing or social integrations yet. Hosted on GitHub Pages (static only). Commercial launch requires a backend-capable host.

## Live site
https://funchatgaming.github.io/funchatgaming/

## Quick start
```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

## Quality gates
```bash
npm run lint
npm run typecheck
npm test
npm run build      # → out/
npm run check:links  # verifies every internal link/asset in out/
npm run verify     # all of the above in one go
```

## Docs
- [Setup](docs/SETUP.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Supabase](docs/SUPABASE.md)

## Stack
Next.js 16 (App Router) · React 19 · TypeScript strict · Tailwind CSS 4 · Supabase JS client (foundation) · GitHub Actions → GitHub Pages

## What works in Phase 1
- Public website: Home, Features, About, Pricing, Contact, Documentation, Privacy, Terms, Login/Register (visual)
- Creator Studio: Overview, YouTube, Videos, Shorts, Upload, Calendar, Comments, Playlists, Live, Analytics, AI Studio, Social, Notifications, Settings
- Admin: Overview, Users, Roles, Accounts, API Config, Quota, Audit Logs, Health, Settings
- Dark/light themes, responsive layouts, charts, tables, loading/empty/disabled states
- Supabase foundation wired in: live, read-only Auth health probe (Admin → System Health). No tables, queries or login yet.

## What does NOT work yet (by design)
- No real authentication / OAuth / password handling
- No YouTube / Meta / TikTok / Telegram / WhatsApp API calls
- No uploads, publishing or payments
- All data is demo data

## Security
- Only `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in the browser
- Never commit `.env.local` or secret keys
- Secrets belong in Supabase Edge Function secrets (Phase 2)
