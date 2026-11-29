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
3. `npm run build` with `GITHUB_ACTIONS=true` (sets `basePath: /funchatgaming`)
4. Upload `out/` → Deploy via GitHub Pages actions

## Enable Pages
1. Push to `main`.
2. Repo → Settings → Pages → Build and deployment → **GitHub Actions**.
3. Actions tab → verify the deploy succeeds.
4. Site: `https://funchatgaming.github.io/funchatgaming/`

## Local static check
```bash
GITHUB_ACTIONS=true npm run build
npx serve out -l 3001   # or: python3 -m http.server -d out 3001
```
