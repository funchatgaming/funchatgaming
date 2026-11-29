import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DEMO_LABEL, adminUsers } from "@/lib/demo-data";
import { initials } from "@/lib/utils";

export const metadata: Metadata = { title: "Users" };

const statusTone: Record<string, "success" | "danger" | "warning"> = {
  Active: "success",
  Suspended: "danger",
  Invited: "warning",
};

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Users" description="Manage studio members and access. Demo users only — no real accounts in Phase 1." badge={DEMO_LABEL} />
      <Card>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="py-3 pr-4 font-medium">User</th>
                  <th className="py-3 pr-4 font-medium">Role</th>
                  <th className="py-3 pr-4 font-medium">Status</th>
                  <th className="py-3 font-medium">Last active</th>
                </tr>
              </thead>
              <tbody>
                {adminUsers.map((user) => (
                  <tr key={user.id} className="border-b border-border last:border-0">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{initials(user.name)}</span>
                        <div>
                          <p className="font-semibold">{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-4">{user.role}</td>
                    <td className="py-3 pr-4"><Badge tone={statusTone[user.status]}>{user.status}</Badge></td>
                    <td className="py-3 text-muted-foreground">{user.lastActive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Invites, suspensions and role changes arrive in Phase 2 with real authentication.</p>
        </CardContent>
      </Card>
    </div>
  );
}
