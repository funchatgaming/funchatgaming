import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DEMO_LABEL, calendarItems } from "@/lib/demo-data";

export const metadata: Metadata = { title: "Content Calendar" };

const typeTone: Record<string, "info" | "success" | "warning" | "muted"> = {
  Video: "info",
  Short: "success",
  Live: "warning",
  Post: "muted",
};

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Content Calendar"
        description="Plan the week — videos, Shorts, lives and posts. Demo schedule only."
        badge={DEMO_LABEL}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {calendarItems.map((item) => (
          <Card key={item.id}>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{item.day}</p>
                <p className="text-lg font-bold">{item.date}</p>
              </div>
              <Badge tone={typeTone[item.type]}>{item.type}</Badge>
              <p className="text-sm font-semibold leading-snug">{item.title}</p>
              <p className="text-xs text-muted-foreground">{item.time}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Drag-and-drop scheduling, reminders and auto-posting arrive in Phase 2. In Phase 1 this calendar is a read-only demo.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
