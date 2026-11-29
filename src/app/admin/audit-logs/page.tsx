import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DEMO_LABEL, auditLogs } from "@/lib/demo-data";

export const metadata: Metadata = { title: "Audit Logs" };

export default function AuditLogsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Audit Logs" description="Who did what, and when. Demo log entries only in Phase 1." badge={DEMO_LABEL} />
      <Card>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="py-3 pr-4 font-medium">Actor</th>
                  <th className="py-3 pr-4 font-medium">Action</th>
                  <th className="py-3 pr-4 font-medium">Target</th>
                  <th className="py-3 pr-4 font-medium">Time</th>
                  <th className="py-3 font-medium">Severity</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((log) => (
                  <tr key={log.id} className="border-b border-border last:border-0">
                    <td className="py-3 pr-4 font-medium">{log.actor}</td>
                    <td className="py-3 pr-4">{log.action}</td>
                    <td className="py-3 pr-4 text-muted-foreground">{log.target}</td>
                    <td className="py-3 pr-4 text-muted-foreground">{log.time}</td>
                    <td className="py-3">
                      <Badge tone={log.severity === "Critical" ? "danger" : log.severity === "Warning" ? "warning" : "muted"}>{log.severity}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
