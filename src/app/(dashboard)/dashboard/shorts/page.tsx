import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DEMO_LABEL, shorts } from "@/lib/demo-data";
import { BarChart } from "@/components/charts/bar-chart";

export const metadata: Metadata = { title: "Shorts Manager" };

export default function ShortsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Shorts Manager"
        description="Track short-form clips, hooks and views. Demo data only — Shorts publishing arrives in Phase 2."
        badge={DEMO_LABEL}
      />
      <Card>
        <CardHeader title="Views by Short (demo)" description="Relative performance across recent Shorts" />
        <CardContent>
          <BarChart data={[{ label: "Clutch", value: 92 }, { label: "Settings", value: 64 }, { label: "Ending", value: 51 }, { label: "Draft", value: 8 }]} />
        </CardContent>
      </Card>
      <div className="grid gap-4 sm:grid-cols-2">
        {shorts.map((short) => (
          <Card key={short.id}>
            <CardContent className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-semibold leading-snug">{short.title}</h2>
                <Badge tone={short.status === "Published" ? "success" : "muted"}>{short.status}</Badge>
              </div>
              <div className="flex gap-4 text-sm text-muted-foreground">
                <span><strong className="text-foreground">{short.views}</strong> views</span>
                <span><strong className="text-foreground">{short.likes}</strong> likes</span>
              </div>
              <div className="flex gap-2">
                <button type="button" disabled className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium opacity-50">Edit (Phase 2)</button>
                <button type="button" disabled className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium opacity-50">Analytics (Phase 2)</button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
