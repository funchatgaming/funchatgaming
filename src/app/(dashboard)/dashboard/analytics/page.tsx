import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { DEMO_LABEL, overviewStats } from "@/lib/demo-data";
import { StatCard } from "@/components/ui/stat-card";
import { AnalyticsOverview } from "@/modules/analytics/analytics-overview";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Analytics" };

const topContent = [
  { title: "Top 10 Boss Fights You Missed", views: "1.1M", ctr: "9.8%", avgView: "8:12" },
  { title: "I Survived 100 Days in Hardcore Mode", views: "842K", ctr: "11.2%", avgView: "24:06" },
  { title: "Building a Mega City in 24 Hours", views: "391K", ctr: "8.4%", avgView: "10:31" },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Views, watch time, subscribers, traffic sources and top content. Demo data only."
        badge={DEMO_LABEL}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overviewStats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>
      <AnalyticsOverview />
      <Card>
        <CardHeader title="Top content (30 days)" description="Demo ranking" action={<Badge tone="muted">Export in Phase 2</Badge>} />
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="py-2 pr-4 font-medium">Content</th>
                  <th className="py-2 pr-4 font-medium">Views</th>
                  <th className="py-2 pr-4 font-medium">CTR</th>
                  <th className="py-2 font-medium">Avg. view duration</th>
                </tr>
              </thead>
              <tbody>
                {topContent.map((row) => (
                  <tr key={row.title} className="border-b border-border last:border-0">
                    <td className="py-3 pr-4 font-medium">{row.title}</td>
                    <td className="py-3 pr-4">{row.views}</td>
                    <td className="py-3 pr-4">{row.ctr}</td>
                    <td className="py-3">{row.avgView}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
