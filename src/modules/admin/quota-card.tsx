import type { QuotaItem } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress";
import { formatNumber } from "@/lib/utils";

export function QuotaCard({ quota }: { quota: QuotaItem }) {
  return (
    <Card>
      <CardContent className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">{quota.service}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">Resets: {quota.resetAt}</p>
          </div>
          <p className="font-mono text-sm">
            {formatNumber(quota.used)} / {formatNumber(quota.limit)} <span className="text-muted-foreground">{quota.unit}</span>
          </p>
        </div>
        <ProgressBar used={quota.used} limit={quota.limit} />
      </CardContent>
    </Card>
  );
}
