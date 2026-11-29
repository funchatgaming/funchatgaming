import { analyticsSeries } from "@/lib/demo-data";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { LineChart } from "@/components/charts/line-chart";
import { BarChart } from "@/components/charts/bar-chart";
import { DonutChart } from "@/components/charts/donut-chart";

export function AnalyticsOverview() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <Card className="min-w-0 lg:col-span-2">
        <CardHeader title="Views & subscribers" description="Last 7 days · demo data" />
        <CardContent>
          <LineChart data={analyticsSeries} />
        </CardContent>
      </Card>
      <Card>
        <CardHeader title="Traffic sources" description="Where viewers found you · demo" />
        <CardContent>
          <DonutChart
            segments={[
              { label: "Browse", value: 42, color: "var(--primary)" },
              { label: "Suggested", value: 31, color: "var(--accent)" },
              { label: "Search", value: 18, color: "#f59e0b" },
              { label: "Other", value: 9, color: "#64748b" },
            ]}
          />
        </CardContent>
      </Card>
      <Card className="min-w-0 lg:col-span-3">
        <CardHeader title="Daily views" description="Bar view of the same demo week" />
        <CardContent>
          <BarChart data={analyticsSeries.map((item) => ({ label: item.label, value: item.views }))} />
        </CardContent>
      </Card>
    </div>
  );
}
