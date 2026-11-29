"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DEMO_LABEL, notifications } from "@/lib/demo-data";

export default function NotificationsPage() {
  const [items, setItems] = useState(notifications);
  const unreadCount = items.filter((item) => item.unread).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        description="Processing, milestones and quota alerts. Demo inbox — mark items read to try the interaction."
        badge={DEMO_LABEL}
        action={
          <Button
            variant="outline"
            onClick={() => setItems((current) => current.map((item) => ({ ...item, unread: false })))}
            disabled={unreadCount === 0}
          >
            Mark all read
          </Button>
        }
      />
      <div className="space-y-3">
        {items.map((item) => (
          <Card key={item.id} className={item.unread ? "border-primary/40" : ""}>
            <CardContent className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold">{item.title}</p>
                  {item.unread ? <Badge tone="info">Unread</Badge> : <Badge tone="muted">Read</Badge>}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{item.body}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.time}</p>
              </div>
              {item.unread ? (
                <Button variant="outline" size="sm" onClick={() => setItems((current) => current.map((entry) => (entry.id === item.id ? { ...entry, unread: false } : entry)))}>
                  Mark read
                </Button>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
