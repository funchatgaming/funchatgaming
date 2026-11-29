"use client";

import { useState } from "react";
import { Pin, PinOff } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DEMO_LABEL, comments } from "@/lib/demo-data";
import { initials } from "@/lib/utils";

const sentimentTone: Record<string, "success" | "muted" | "danger"> = {
  Positive: "success",
  Neutral: "muted",
  "Needs review": "danger",
};

export default function CommentsPage() {
  const [pinned, setPinned] = useState<Record<string, boolean>>(
    Object.fromEntries(comments.map((comment) => [comment.id, comment.pinned])),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Comments"
        description="Moderate and reply to comments with sentiment labels. Demo comments only — no live moderation in Phase 1."
        badge={DEMO_LABEL}
      />
      <div className="space-y-3">
        {comments.map((comment) => (
          <Card key={comment.id}>
            <CardContent className="flex gap-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {initials(comment.author)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold">{comment.author}</p>
                  <Badge tone={sentimentTone[comment.sentiment]}>{comment.sentiment}</Badge>
                  {pinned[comment.id] ? <Badge tone="info">Pinned</Badge> : null}
                  <span className="text-xs text-muted-foreground">{comment.time}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed">{comment.text}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button type="button" disabled className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium opacity-50">Reply (Phase 2)</button>
                  <button
                    type="button"
                    onClick={() => setPinned((current) => ({ ...current, [comment.id]: !current[comment.id] }))}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted"
                  >
                    {pinned[comment.id] ? <PinOff className="h-3.5 w-3.5" /> : <Pin className="h-3.5 w-3.5" />}
                    {pinned[comment.id] ? "Unpin" : "Pin"}
                  </button>
                  <button type="button" disabled className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium opacity-50">Hide (Phase 2)</button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
