"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { DEMO_LABEL } from "@/lib/demo-data";

export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="space-y-6">
      <PageHeader title="Admin Settings" description="Workspace-wide controls. Demo form — changes are not persisted in Phase 1." badge={DEMO_LABEL} />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSaved(true);
        }}
        className="grid gap-5 lg:grid-cols-2"
      >
        <Card>
          <CardHeader title="Workspace" description="General (demo)" />
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="admin-workspace">Workspace name</Label>
              <Input id="admin-workspace" defaultValue="FUNCHATGAMING" />
            </div>
            <div>
              <Label htmlFor="admin-plan">Plan</Label>
              <Select id="admin-plan" defaultValue="free">
                <option value="free">Free (Phase 1)</option>
                <option value="creator">Creator (Phase 2)</option>
                <option value="team">Team (Phase 2)</option>
              </Select>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader title="Security" description="Authentication arrives in Phase 2" />
          <CardContent className="space-y-4">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-border" />
              Require 2FA for admins (Phase 2)
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-border" />
              Log all admin actions (demo)
            </label>
            <p className="text-xs text-muted-foreground">Do not implement password submission on GitHub Pages. Real auth needs a backend-capable host.</p>
          </CardContent>
        </Card>
        <div className="lg:col-span-2">
          {saved ? (
            <div className="mb-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm">
              <Badge tone="warning">Demo only</Badge>
              <p className="mt-2">Settings were not saved — Phase 1 has no backend.</p>
            </div>
          ) : null}
          <Button type="submit" size="lg">Save admin settings (demo)</Button>
        </div>
      </form>
    </div>
  );
}
