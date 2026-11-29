"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { DEMO_LABEL, videos } from "@/lib/demo-data";
import { VideoCard } from "@/modules/youtube/video-card";
import { EmptyState } from "@/components/ui/empty-state";

type Filter = "All" | "Published" | "Draft" | "Scheduled" | "Processing";

export default function VideosPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const filtered = videos.filter((video) => {
    const matchesQuery = video.title.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === "All" || video.status === filter;
    return matchesQuery && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Video Manager"
        description="Manage long-form videos — search, filter by status and review performance. Demo data only."
        badge={DEMO_LABEL}
      />
      <Card>
        <CardContent className="flex flex-col gap-3 sm:flex-row">
          <Input placeholder="Search videos…" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search videos" />
          <Select value={filter} onChange={(event) => setFilter(event.target.value as Filter)} aria-label="Filter by status" className="sm:w-48">
            <option>All</option>
            <option>Published</option>
            <option>Draft</option>
            <option>Scheduled</option>
            <option>Processing</option>
          </Select>
        </CardContent>
      </Card>
      <div className="flex flex-wrap gap-2">
        {(["All", "Published", "Draft", "Scheduled", "Processing"] as Filter[]).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`rounded-full border px-3 py-1.5 text-sm font-medium ${filter === item ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-muted"}`}
          >
            {item}
          </button>
        ))}
        <Badge tone="muted" className="ml-auto">{filtered.length} result{filtered.length === 1 ? "" : "s"}</Badge>
      </div>
      {filtered.length === 0 ? (
        <EmptyState title="No videos match" description="Try a different search term or status filter." />
      ) : (
        <div className="space-y-3">
          {filtered.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      )}
    </div>
  );
}
