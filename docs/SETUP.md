# FUNCHATGAMING — Setup

## Prerequisites
- Node.js 22 (CI uses Node 22; Node 20+ works locally)
- npm
- Git

## Local development
```bash
git clone https://github.com/funchatgaming/funchatgaming.github.io.git
cd funchatgaming
npm install
cp .env.example .env.local   # fill in Supabase keys when ready
npm run dev                  # http://localhost:3000
```

## Quality gates (must pass before merge)
```bash
npm run lint
npm run typecheck
npm test
npm run build                # static export to out/
```

## Environment
See `.env.example`. Only these public vars are used in the browser:
- `NEXT_PUBLIC_APP_NAME`
- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Never commit `.env.local` or any secret/service-role key.
