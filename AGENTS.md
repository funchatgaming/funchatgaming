<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## FUNCHATGAMING project rules

- Brand: FUNCHATGAMING (repo: `funchatgaming.github.io` — user site served from the domain root, no basePath). Never reintroduce the old NEXVORA name.
- Phase 1 is static-only (`output: "export"`). No Server Actions, cookies, headers, redirects, rewrites, ISR, or dynamic routes without `generateStaticParams`.
- All data is demo data — label it. Never fabricate successful connections or publishing.
- Only `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in frontend code. Never commit secrets.
- No real login/OAuth/password submission on GitHub Pages.
- Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` before merging to `main`.
- Use feature branches + meaningful commits. Do not overwrite working code blindly.
