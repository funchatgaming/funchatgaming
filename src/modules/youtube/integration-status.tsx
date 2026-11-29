import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getSupabaseStatus } from "@/lib/supabase";

export function IntegrationStatus() {
  const status = getSupabaseStatus();
  return (
    <Card>
      <CardContent className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">Backend foundation: Supabase</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {status.configured
              ? `Configured — project host: ${status.urlHost}. Phase 1 uses demo data only; no live queries yet.`
              : "Not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to .env.local (see .env.example)."}
          </p>
        </div>
        <Badge tone={status.configured ? "success" : "warning"}>{status.configured ? "Configured" : "Not configured"}</Badge>
      </CardContent>
    </Card>
  );
}
