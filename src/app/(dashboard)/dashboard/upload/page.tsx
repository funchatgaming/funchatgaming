import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DEMO_LABEL } from "@/lib/demo-data";
import { UploadForm } from "@/modules/content/upload-form";

export const metadata: Metadata = { title: "Upload Studio" };

export default function UploadPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Upload Studio"
        description="Upload videos and Shorts with metadata, visibility and scheduling. Phase 1 is a visual interface only — nothing is uploaded."
        badge={DEMO_LABEL}
        action={<Badge tone="warning">No uploads in Phase 1</Badge>}
      />
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="New upload" description="Fill in metadata — demo only" />
          <CardContent>
            <UploadForm />
          </CardContent>
        </Card>
        <div className="space-y-4">
          <Card>
            <CardHeader title="Upload checklist" description="Before you publish (Phase 2)" />
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                <li>Title under 100 characters</li>
                <li>Thumbnail 1280×720</li>
                <li>Description with timestamps</li>
                <li>End screen & cards planned</li>
                <li>Captions uploaded</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader title="Processing queue" description="Demo" />
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center justify-between"><span>Speedrun World Record Attempt</span><Badge tone="warning">Processing</Badge></div>
              <p className="text-muted-foreground">Processing is simulated in the demo. Real transcoding arrives in Phase 2.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
