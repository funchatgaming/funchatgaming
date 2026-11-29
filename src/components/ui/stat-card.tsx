import type { StatItem } from "@/types";
import { Card, CardContent } from "./card";
import { Badge } from "./badge";
import { Sparkline } from "@/components/charts/sparkline";

export function StatCard({ stat }: { stat: StatItem }) {
  return (
    <Card>
      <CardContent className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-1 text-2xl font-bold tracking-tight">{stat.value}</p>
          </div>
          <Badge tone={stat.deltaPositive ? "success" : "danger"}>{stat.delta}</Badge>
        </div>
        <Sparkline data={stat.spark} />
        <p className="text-xs text-muted-foreground">vs previous 30 days · demo</p>
      </CardContent>
    </Card>
  );
}
