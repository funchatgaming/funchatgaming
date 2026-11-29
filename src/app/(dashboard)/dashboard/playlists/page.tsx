import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DEMO_LABEL, playlists } from "@/lib/demo-data";

export const metadata: Metadata = { title: "Playlists" };

export default function PlaylistsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Playlists"
        description="Organise series and collections. Demo playlists only."
        badge={DEMO_LABEL}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {playlists.map((playlist) => (
          <Card key={playlist.id}>
            <CardContent className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-semibold">{playlist.title}</h2>
                <Badge tone={playlist.visibility === "Public" ? "success" : "muted"}>{playlist.visibility}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{playlist.videos} videos · {playlist.views} views</p>
              <div className="flex gap-2">
                <button type="button" disabled className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium opacity-50">Edit (Phase 2)</button>
                <button type="button" disabled className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium opacity-50">Reorder (Phase 2)</button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
