"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { DEMO_LABEL } from "@/lib/demo-data";
import { getSupabaseStatus } from "@/lib/supabase";

export default function ApiConfigPage() {
  const [saved, setSaved] = useState(false);
  const status = getSupabaseStatus();
  return (
    <div className="space-y-6">
      <PageHeader title="API Configuration" description="Provider keys and endpoints. Secrets never go in frontend code — configure them in Supabase Edge Function secrets." badge={DEMO_LABEL} />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader title="Supabase (foundation)" description="Publishable key only in the browser" action={<Badge tone={status.configured ? "success" : "warning"}>{status.configured ? "Configured" : "Not configured"}</Badge>} />
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="api-supabase-url">Project URL</Label>
              <Input id="api-supabase-url" placeholder="https://your-project.supabase.co" disabled />
              <p className="mt-1 text-xs text-muted-foreground">Set NEXT_PUBLIC_SUPABASE_URL in .env.local. Current host: {status.urlHost}.</p>
            </div>
            <div>
              <Label htmlFor="api-supabase-key">Publishable key</Label>
              <Input id="api-supabase-key" type="password" placeholder="sb_publishable_…" disabled />
              <p className="mt-1 text-xs text-muted-foreground">Set NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local. Never use the secret/service-role key here.</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader title="Social providers" description="OAuth credentials live server-side (Phase 2)" />
          <CardContent>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setSaved(true);
              }}
              className="space-y-4"
            >
              <div>
                <Label htmlFor="api-yt">YouTube Client ID (demo field)</Label>
                <Input id="api-yt" placeholder="Not configured — Phase 2" disabled />
              </div>
              <div>
                <Label htmlFor="api-meta">Meta App ID (demo field)</Label>
                <Input id="api-meta" placeholder="Not configured — Phase 2" disabled />
              </div>
              {saved ? (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm">
                  <Badge tone="warning">Demo only</Badge>
                  <p className="mt-2">Nothing was saved. Provider secrets belong in Supabase Edge Function secrets, never in this static site.</p>
                </div>
              ) : null}
              <Button type="submit" disabled>Save (Phase 2)</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
