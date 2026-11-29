import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DEMO_LABEL, roles } from "@/lib/demo-data";

export const metadata: Metadata = { title: "Roles & Permissions" };

export default function RolesPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Roles & Permissions" description="Define who can do what. Demo roles only in Phase 1." badge={DEMO_LABEL} />
      <div className="grid gap-4 sm:grid-cols-2">
        {roles.map((role) => (
          <Card key={role.name}>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-semibold">{role.name}</h2>
                <Badge tone="muted">{role.members} member{role.members === 1 ? "" : "s"}</Badge>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{role.permissions}</p>
              <button type="button" disabled className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium opacity-50">Edit permissions (Phase 2)</button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
