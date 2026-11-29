"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

/**
 * Visual-only upload form for Phase 1.
 * No file is uploaded and no API call is made.
 */
export function UploadForm() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-5"
    >
      <div>
        <Label htmlFor="upload-title">Title</Label>
        <Input id="upload-title" placeholder="e.g. I Survived 100 Days in Hardcore Mode" required />
      </div>
      <div>
        <Label htmlFor="upload-desc">Description</Label>
        <Textarea id="upload-desc" rows={4} placeholder="Write a description… (demo only — nothing is published)" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="upload-type">Video type</Label>
          <Select id="upload-type" defaultValue="video">
            <option value="video">Long-form video</option>
            <option value="short">Short</option>
            <option value="live">Live stream (scheduled)</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="upload-visibility">Visibility</Label>
          <Select id="upload-visibility" defaultValue="draft">
            <option value="draft">Draft (demo)</option>
            <option value="unlisted">Unlisted (demo)</option>
            <option value="public">Public (demo)</option>
          </Select>
        </div>
      </div>
      <div className="rounded-xl border border-dashed border-border bg-muted/40 p-6 text-center">
        <p className="text-sm font-semibold">Drop video file here (demo)</p>
        <p className="mt-1 text-sm text-muted-foreground">Phase 1 is UI only — files are not uploaded or stored.</p>
        <Button type="button" variant="outline" className="mt-3" disabled>
          Select file (disabled in Phase 1)
        </Button>
      </div>
      {submitted ? (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm">
          <Badge tone="warning">Demo only</Badge>
          <p className="mt-2">This form is a visual prototype. No video was uploaded and nothing was published.</p>
        </div>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <Button type="submit">Save draft (demo)</Button>
        <Button type="button" variant="outline" disabled>Publish (Phase 2)</Button>
      </div>
    </form>
  );
}
