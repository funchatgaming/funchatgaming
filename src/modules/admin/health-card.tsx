import { Badge } from "@/components/ui/badge";
import { SupabaseLiveBadge } from "@/modules/admin/supabase-live-status";

const checks = [
  { name: "Static site build", status: "Operational", tone: "success" as const },
  { name: "GitHub Pages deployment", status: "Operational", tone: "success" as const },
  { name: "YouTube API", status: "Not connected", tone: "muted" as const },
  { name: "Social publishing", status: "Phase 2", tone: "muted" as const },
];

export function HealthCard() {
  return (
    <div className="space-y-3">
      {checks.map((check) => (
        <div key={check.name} className="flex items-center justify-between gap-3 border-b border-border pb-3 last:border-0 last:pb-0">
          <p className="text-sm font-medium">{check.name}</p>
          <Badge tone={check.tone}>{check.status}</Badge>
        </div>
      ))}
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium">Supabase Auth (live probe)</p>
        <SupabaseLiveBadge />
      </div>
      <p className="text-xs text-muted-foreground">Supabase status is a real read-only health probe from your browser. Other rows are static Phase 1 labels.</p>
    </div>
  );
}
