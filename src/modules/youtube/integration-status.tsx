import { Card, CardContent } from "@/components/ui/card";
import { getSupabaseStatus } from "@/lib/supabase";
import { SupabaseLiveBadge } from "@/modules/admin/supabase-live-status";

export function IntegrationStatus() {
  const status = getSupabaseStatus();
  return (
    <Card>
      <CardContent className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold">Backend foundation: Supabase</p>
          <p className="mt-1 break-words text-sm text-muted-foreground">
            {status.configured
              ? `Project host: ${status.urlHost}. Live health probe only — dashboard figures below are still demo data (no queries, no login in Phase 1).`
              : "Not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to .env.local (see .env.example)."}
          </p>
        </div>
        <SupabaseLiveBadge />
      </CardContent>
    </Card>
  );
}
