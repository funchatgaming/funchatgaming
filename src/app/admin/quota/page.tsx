import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { DEMO_LABEL, quotas } from "@/lib/demo-data";
import { QuotaCard } from "@/modules/admin/quota-card";

export const metadata: Metadata = { title: "API Quota" };

export default function QuotaPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="API Quota Monitoring" description="Track provider and platform usage against limits. Demo numbers only." badge={DEMO_LABEL} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {quotas.map((quota) => (
          <QuotaCard key={quota.service} quota={quota} />
        ))}
      </div>
    </div>
  );
}
