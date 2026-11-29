import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DEMO_LABEL, adminUsers, auditLogs, quotas } from "@/lib/demo-data";
import { HealthCard } from "@/modules/admin/health-card";
import { QuotaCard } from "@/modules/admin/quota-card";
import { quotaPercent } from "@/lib/utils";

export const metadata: Metadata = { title: "Admin Overview" };

export default function AdminOverviewPage() {
  const critical = auditLogs.filter((log) => log.severity === "Critical").length;
  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Overview"
        description="Users, roles, integrations, quotas, audit logs and system health — all demo data in Phase 1."
        badge={DEMO_LABEL}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total users", value: String(adminUsers.length), note: "demo accounts" },
          { label: "Active sessions", value: "3", note: "demo" },
          { label: "Critical audit events", value: String(critical), note: "last 7 days" },
          { label: "Highest quota use", value: `${Math.max(...quotas.map((q) => quotaPercent(q.used, q.limit)))}%`, note: "YouTube API" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="mt-1 text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.note}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader title="System health" description="Static demo labels" action={<Link href="/admin/health/" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">Details <ArrowRight className="h-4 w-4" /></Link>} />
          <CardContent><HealthCard /></CardContent>
        </Card>
        <Card>
          <CardHeader title="Recent audit events" description="Latest activity · demo" action={<Link href="/admin/audit-logs/" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">View all <ArrowRight className="h-4 w-4" /></Link>} />
          <CardContent className="space-y-3">
            {auditLogs.slice(0, 4).map((log) => (
              <div key={log.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 last:border-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium">{log.action} — {log.target}</p>
                  <p className="text-xs text-muted-foreground">{log.actor} · {log.time}</p>
                </div>
                <Badge tone={log.severity === "Critical" ? "danger" : log.severity === "Warning" ? "warning" : "muted"}>{log.severity}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {quotas.slice(0, 3).map((quota) => (
          <QuotaCard key={quota.service} quota={quota} />
        ))}
      </div>
    </div>
  );
}
