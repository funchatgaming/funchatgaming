"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { DEMO_LABEL } from "@/lib/demo-data";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Channel and studio preferences. Demo form — changes are not saved to a backend in Phase 1."
        badge={DEMO_LABEL}
      />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSaved(true);
        }}
        className="grid gap-5 lg:grid-cols-2"
      >
        <Card>
          <CardHeader title="Channel" description="Public channel details (demo)" />
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="settings-channel">Channel name</Label>
              <Input id="settings-channel" defaultValue="FUNCHATGAMING" />
            </div>
            <div>
              <Label htmlFor="settings-handle">Handle</Label>
              <Input id="settings-handle" defaultValue="@funchatgaming" />
            </div>
            <div>
              <Label htmlFor="settings-bio">Bio</Label>
              <Textarea id="settings-bio" rows={3} defaultValue="Gaming creator studio — videos, Shorts and live streams." />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader title="Studio preferences" description="Notifications and defaults (demo)" />
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="settings-lang">Language</Label>
              <Select id="settings-lang" defaultValue="en">
                <option value="en">English</option>
                <option value="si">Sinhala</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="settings-tz">Timezone</Label>
              <Select id="settings-tz" defaultValue="Asia/Colombo">
                <option value="Asia/Colombo">Asia/Colombo</option>
                <option value="America/New_York">America/New_York</option>
                <option value="Europe/London">Europe/London</option>
              </Select>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-border" />
              Email me about milestones (demo)
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="h-4 w-4 rounded border-border" />
              Weekly analytics digest (demo)
            </label>
          </CardContent>
        </Card>
        <div className="lg:col-span-2">
          {saved ? (
            <div className="mb-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm">
              <Badge tone="warning">Demo only</Badge>
              <p className="mt-2">Settings were not saved — Phase 1 has no backend. Real persistence arrives in Phase 2.</p>
            </div>
          ) : null}
          <Button type="submit" size="lg">Save settings (demo)</Button>
        </div>
      </form>
    </div>
  );
}
