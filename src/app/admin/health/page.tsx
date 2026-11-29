import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { DEMO_LABEL } from "@/lib/demo-data";
import { HealthCard } from "@/modules/admin/health-card";
import { getSupabaseStatus } from "@/lib/supabase";
import { SupabaseLiveBadge } from "@/modules/admin/supabase-live-status";

export const metadata: Metadata = { title: "System Health" };

export default function HealthPage() {
  const status = getSupabaseStatus();
  return (
    <div className="space-y-6">
      <PageHeader title="System Health" description="Build, deployment and integration status. Supabase is probed live (read-only); other rows are static Phase 1 labels." badge={DEMO_LABEL} />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader title="Service status" description="Phase 1 demo" />
          <CardContent><HealthCard /></CardContent>
        </Card>
        <Card>
          <CardHeader title="Supabase connection" description="Foundation check" action={<SupabaseLiveBadge />} />
          <CardContent className="space-y-3 text-sm">
            <p><strong>Project host:</strong> <span className="font-mono">{status.urlHost}</span></p>
            <p className="text-muted-foreground">
              {status.configured
                ? "Publishable key present and the Auth health endpoint is probed live from your browser. No tables are queried — real data arrives in Phase 2 with RLS enabled."
                : "Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to .env.local (see .env.example), then restart the dev server."}
            </p>
            <p className="text-xs text-muted-foreground">Never expose the secret/service-role key in frontend code.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
