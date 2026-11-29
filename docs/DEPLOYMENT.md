# FUNCHATGAMING — Deployment (GitHub Pages)

## Architecture
- GitHub Pages hosts the **static frontend only** (`output: "export"` → `out/`).
- Authentication, database, OAuth and publishing belong to Supabase (Phase 2).
- GitHub Pages terms prohibit commercial SaaS hosting — Phase 1 is a
  non-commercial prototype. Move to a backend-capable host before launch.

## GitHub Actions
`.github/workflows/deploy.yml` runs on push to `main`:
1. Checkout → Setup Node 22 → `npm ci`
2. `npm run lint` → `npm run typecheck`
3. `npm test` → `npm run build` (no basePath — user site at domain root)
4. `npm run check:links` → Upload `out/` → Deploy via GitHub Pages actions

## Enable Pages
1. Push to `main`.
2. Repo → Settings → Pages → Build and deployment → **GitHub Actions**.
3. Actions tab → verify the deploy succeeds.
4. Site: `https://funchatgaming.github.io/`

## Why the repo is named `funchatgaming.github.io`
A repository named `<username>.github.io` is a GitHub Pages **user site** and is
served from the domain root. Any other repo name is a *project site* served
under `/<repo>/`. The repo was renamed from `funchatgaming` to move the site
to the root. Old `/funchatgaming/...` links are forwarded to the new paths by
`public/funchatgaming/index.html` and the 404 page (`src/app/not-found.tsx`).

## Local static check
```bash
npm run build && npm run check:links
npx serve out -l 3001   # or: python3 -m http.server -d out 3001
```
