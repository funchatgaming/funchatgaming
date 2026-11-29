import type { VideoItem } from "@/types";
import { Badge } from "@/components/ui/badge";

const statusTone: Record<VideoItem["status"], "success" | "muted" | "info" | "warning"> = {
  Published: "success",
  Draft: "muted",
  Scheduled: "info",
  Processing: "warning",
};

export function VideoCard({ video }: { video: VideoItem }) {
  return (
    <article className="flex gap-4 rounded-xl border border-border bg-card p-4">
      <div
        className="flex h-20 w-32 shrink-0 items-center justify-center rounded-lg text-white"
        style={{ background: `linear-gradient(135deg, hsl(${video.thumbnailHue} 80% 45%), hsl(${(video.thumbnailHue + 40) % 360} 80% 30%))` }}
        aria-hidden="true"
      >
        <span className="rounded bg-black/50 px-2 py-1 font-mono text-xs">{video.duration}</span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={statusTone[video.status]}>{video.status}</Badge>
          <span className="text-xs text-muted-foreground">{video.publishedAt}</span>
        </div>
        <h3 className="mt-1.5 line-clamp-2 text-sm font-semibold leading-snug">{video.title}</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          {video.views} views · {video.likes} likes · {video.comments} comments
        </p>
      </div>
    </article>
  );
}
