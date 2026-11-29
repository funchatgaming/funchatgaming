import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { DEMO_LABEL } from "@/lib/demo-data";
import { IntegrationGrid } from "@/modules/social/integration-grid";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "Social Manager" };

export default function SocialPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Social Manager"
        description="Connect and manage every platform from one place. Phase 1 shows the integration interfaces — no accounts are connected and nothing is published."
        badge={DEMO_LABEL}
      />
      <IntegrationGrid />
      <Card>
        <CardContent>
          <p className="text-sm leading-relaxed text-muted-foreground">
            <strong className="text-foreground">How connections will work (Phase 2):</strong> each platform will use official OAuth via Supabase Edge Functions. Client secrets stay server-side, tokens are encrypted, and every publish action is logged. Until then, “Connect” buttons stay disabled — by design.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
