import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const checks = [
  { name: "Static site build", status: "Operational", tone: "success" as const },
  { name: "GitHub Pages deployment", status: "Operational", tone: "success" as const },
  { name: "Supabase (foundation)", status: "Not configured", tone: "warning" as const },
  { name: "YouTube API", status: "Not connected", tone: "muted" as const },
  { name: "Social publishing", status: "Phase 2", tone: "muted" as const },
];

export function HealthCard() {
  return (
    <Card>
      <CardContent className="space-y-3">
        {checks.map((check) => (
          <div key={check.name} className="flex items-center justify-between gap-3 border-b border-border pb-3 last:border-0 last:pb-0">
            <p className="text-sm font-medium">{check.name}</p>
            <Badge tone={check.tone}>{check.status}</Badge>
          </div>
        ))}
        <p className="text-xs text-muted-foreground">Health checks are static demo labels in Phase 1 — no live probes run from GitHub Pages.</p>
      </CardContent>
    </Card>
  );
}
