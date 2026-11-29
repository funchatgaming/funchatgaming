import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DEMO_LABEL } from "@/lib/demo-data";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Live Streaming" };

export default function LivePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Live Streaming"
        description="Schedule streams, review chat highlights and VOD performance. Interface only in Phase 1 — no live broadcasting."
        badge={DEMO_LABEL}
      />
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Next stream" description="Scheduled · demo" action={<Badge tone="info">Scheduled</Badge>} />
          <CardContent className="space-y-4">
            <div>
              <p className="text-lg font-bold">Ranked Live — Road to Diamond</p>
              <p className="mt-1 text-sm text-muted-foreground">Wednesday, Dec 3 · 8:00 PM · 2 hr planned</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: "Peak viewers (last)", value: "3,412" },
                { label: "Chat messages", value: "18.2K" },
                { label: "New subs (live)", value: "+312" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-border p-3">
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="mt-1 text-lg font-bold">{stat.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button disabled>Go live (Phase 2)</Button>
              <Button variant="outline" disabled>Edit stream (Phase 2)</Button>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader title="Stream checklist" description="Before you go live" />
          <CardContent>
            <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              <li>Title & thumbnail ready</li>
              <li>Moderators assigned</li>
              <li>Chat rules pinned</li>
              <li>Alerts & overlays tested</li>
              <li>Recording enabled</li>
            </ul>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader title="Recent streams" description="Demo history" />
        <CardContent className="space-y-3">
          {[
            { title: "Ranked Grind #11 — Diamond Push", date: "2 days ago", viewers: "3,412", duration: "2:14:08" },
            { title: "Community Game Night", date: "5 days ago", viewers: "2,105", duration: "1:47:33" },
            { title: "Speedrun Attempts — Live", date: "1 week ago", viewers: "1,876", duration: "3:02:19" },
          ].map((stream) => (
            <div key={stream.title} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-4">
              <div>
                <p className="font-semibold">{stream.title}</p>
                <p className="text-sm text-muted-foreground">{stream.date} · {stream.duration}</p>
              </div>
              <Badge tone="muted">{stream.viewers} peak viewers</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
