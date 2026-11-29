/** Prefix used when the site was a GitHub Pages project site. */
export const LEGACY_PREFIX = "/funchatgaming";

/**
 * Maps an old `/funchatgaming/...` URL to its new root path.
 * Returns null when the path is not a legacy path.
 */
export function getLegacyRedirectTarget(pathname: string, search = "", hash = ""): string | null {
  if (pathname !== LEGACY_PREFIX && !pathname.startsWith(`${LEGACY_PREFIX}/`)) return null;
  let rest = pathname.slice(LEGACY_PREFIX.length) || "/";
  if (!rest.startsWith("/")) rest = `/${rest}`;
  return `${rest}${search}${hash}`;
}
