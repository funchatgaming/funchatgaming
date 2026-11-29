import { integrations } from "@/lib/demo-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function IntegrationGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {integrations.map((item) => (
        <Card key={item.id}>
          <CardContent className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-muted-foreground">{item.handle}</p>
              </div>
              <Badge tone={item.status === "Not connected" ? "muted" : "warning"}>{item.status}</Badge>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            <p className="text-xs text-muted-foreground">Last sync: {item.lastSync}</p>
            <Button variant="outline" size="sm" disabled>Connect (Phase 2)</Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
