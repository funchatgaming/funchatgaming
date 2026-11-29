#!/usr/bin/env node
/**
 * FUNCHATGAMING — static export link & asset checker.
 * Scans every HTML file in out/ and verifies that each internal href/src
 * resolves to a real file in the export. Respects the GitHub Pages basePath.
 *
 * Usage: node scripts/check-links.mjs [outDir] [basePath]
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const outDir = process.argv[2] ?? "out";
const basePath = process.argv[3] ?? process.env.PAGES_BASE_PATH ?? ""; // user site → served from root

if (!existsSync(outDir)) {
  console.error(`✗ ${outDir}/ not found — run "npm run build" first.`);
  process.exit(1);
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

function resolveTarget(url) {
  let path = url.split("#")[0].split("?")[0];
  if (!path) return true; // pure fragment
  if (basePath) {
    if (path !== basePath && !path.startsWith(`${basePath}/`)) return false;
    path = path.slice(basePath.length) || "/";
  }
  const decoded = decodeURIComponent(path);
  const candidates = [join(outDir, decoded), join(outDir, decoded, "index.html"), join(outDir, `${decoded}.html`)];
  return candidates.some((candidate) => existsSync(candidate) && statSync(candidate).isFile());
}

const htmlFiles = walk(outDir).filter((file) => file.endsWith(".html"));
const attr = /\s(?:href|src)="([^"]+)"/g;
const broken = [];
let checked = 0;

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  for (const match of html.matchAll(attr)) {
    const url = match[1];
    if (!url.startsWith("/") || url.startsWith("//")) continue; // external, mailto, data:, relative fragments
    checked += 1;
    if (!resolveTarget(url)) broken.push(`${relative(outDir, file)} → ${url}`);
  }
}

if (broken.length > 0) {
  console.error(`✗ ${broken.length} broken internal link(s) out of ${checked}:`);
  for (const line of [...new Set(broken)]) console.error(`  ${line}`);
  process.exit(1);
}
console.log(`✓ ${checked} internal links/assets verified across ${htmlFiles.length} pages (basePath: "${basePath || "/"}")`);
