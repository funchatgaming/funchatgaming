import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, UploadCloud } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DEMO_LABEL, notifications, overviewStats, videos } from "@/lib/demo-data";
import { VideoCard } from "@/modules/youtube/video-card";
import { IntegrationStatus } from "@/modules/youtube/integration-status";
import { AnalyticsOverview } from "@/modules/analytics/analytics-overview";

export const metadata: Metadata = { title: "Overview" };

export default function DashboardOverviewPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Overview"
        description="Welcome back to FUNCHATGAMING. Here is your channel at a glance — all demo data for Phase 1."
        badge={DEMO_LABEL}
        action={
          <Link href="/dashboard/upload/" className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90">
            <UploadCloud className="h-4 w-4" /> New upload
          </Link>
        }
      />
      <IntegrationStatus />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overviewStats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>
      <AnalyticsOverview />
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Recent videos"
            description="Latest uploads · demo"
            action={<Link href="/dashboard/videos/" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">View all <ArrowRight className="h-4 w-4" /></Link>}
          />
          <CardContent className="space-y-3">
            {videos.slice(0, 3).map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader title="Notifications" description="Latest alerts · demo" />
          <CardContent className="space-y-3">
            {notifications.map((item) => (
              <div key={item.id} className="rounded-xl border border-border p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold">{item.title}</p>
                  {item.unread ? <Badge tone="info">New</Badge> : null}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{item.body}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.time}</p>
              </div>
            ))}
            <Link href="/dashboard/notifications/" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              All notifications <ArrowRight className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
