import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DEMO_LABEL, overviewStats, videos } from "@/lib/demo-data";
import { StatCard } from "@/components/ui/stat-card";
import { VideoCard } from "@/modules/youtube/video-card";
import { IntegrationStatus } from "@/modules/youtube/integration-status";
import { AnalyticsOverview } from "@/modules/analytics/analytics-overview";

export const metadata: Metadata = { title: "YouTube Dashboard" };

export default function YoutubePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="YouTube Dashboard"
        description="Channel overview for @funchatgaming — growth, top content and recent activity. Demo data only; connect your channel in Phase 2."
        badge={DEMO_LABEL}
      />
      <IntegrationStatus />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overviewStats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>
      <AnalyticsOverview />
      <Card>
        <CardHeader title="Top performing videos" description="By views · demo" action={<Badge tone="muted">Not connected</Badge>} />
        <CardContent className="space-y-3">
          {videos.filter((video) => video.status === "Published").map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
