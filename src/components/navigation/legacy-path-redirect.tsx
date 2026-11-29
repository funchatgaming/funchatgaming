"use client";

import { useEffect, useState } from "react";
import { getLegacyRedirectTarget } from "@/lib/legacy-path";

/**
 * Old links used the project-site prefix (/funchatgaming/...). The site now
 * lives at the domain root, so forward those visitors to the same page.
 */
export function LegacyPathRedirect() {
  const [target, setTarget] = useState<string | null>(null);

  useEffect(() => {
    const next = getLegacyRedirectTarget(window.location.pathname, window.location.search, window.location.hash);
    if (next) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading window is only possible after mount
      setTarget(next);
      window.location.replace(next);
    }
  }, []);

  if (!target) return null;
  return (
    <p className="text-sm text-muted-foreground" role="status">
      This page moved. Redirecting to <a className="font-medium text-primary underline" href={target}>{target}</a>…
    </p>
  );
}
