import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { DEMO_LABEL } from "@/lib/demo-data";
import { IntegrationGrid } from "@/modules/social/integration-grid";

export const metadata: Metadata = { title: "Connected Accounts" };

export default function AccountsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Connected Accounts"
        description="Social and video accounts linked to the studio. None are connected in Phase 1 — interfaces only."
        badge={DEMO_LABEL}
      />
      <IntegrationGrid />
    </div>
  );
}
