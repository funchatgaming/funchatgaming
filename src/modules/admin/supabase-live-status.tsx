"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { probeSupabase, type SupabaseProbeState } from "@/lib/supabase";

const labels: Record<SupabaseProbeState, { text: string; tone: "success" | "warning" | "danger" | "muted" }> = {
  "not-configured": { text: "Not configured", tone: "warning" },
  checking: { text: "Checking…", tone: "muted" },
  online: { text: "Reachable", tone: "success" },
  offline: { text: "Unreachable / paused", tone: "danger" },
};

/** Hook: runs a real read-only health probe against Supabase Auth once on mount. */
export function useSupabaseProbe(): SupabaseProbeState {
  const [state, setState] = useState<SupabaseProbeState>("checking");
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    probeSupabase(controller.signal).then((result) => {
      if (active) setState(result);
    });
    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);
  return state;
}

export function SupabaseLiveBadge() {
  const state = useSupabaseProbe();
  const label = labels[state];
  return (
    <Badge tone={label.tone} className="whitespace-nowrap">
      <span aria-hidden className={state === "online" ? "h-1.5 w-1.5 rounded-full bg-current animate-pulse" : "h-1.5 w-1.5 rounded-full bg-current"} />
      {label.text}
    </Badge>
  );
}
