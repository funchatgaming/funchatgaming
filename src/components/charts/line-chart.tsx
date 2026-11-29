interface Point {
  label: string;
  views: number;
  subs: number;
}

export function LineChart({ data }: { data: Point[] }) {
  const width = 640;
  const height = 220;
  const padding = 36;
  const maxViews = Math.max(...data.map((d) => d.views)) * 1.15;
  const maxSubs = Math.max(...data.map((d) => d.subs)) * 1.15;

  const x = (index: number) => padding + (index / (data.length - 1)) * (width - padding * 2);
  const yViews = (value: number) => height - padding - (value / maxViews) * (height - padding * 2);
  const ySubs = (value: number) => height - padding - (value / maxSubs) * (height - padding * 2);

  const viewsPath = data.map((d, i) => `${i === 0 ? "M" : "L"}${x(i)},${yViews(d.views)}`).join(" ");
  const subsPath = data.map((d, i) => `${i === 0 ? "M" : "L"}${x(i)},${ySubs(d.subs)}`).join(" ");

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height}`} className="min-w-[520px] w-full" role="img" aria-label="Views and subscribers by day (demo data)">
        {[0.25, 0.5, 0.75, 1].map((ratio) => {
          const y = padding + (1 - ratio) * (height - padding * 2);
          return <line key={ratio} x1={padding} x2={width - padding} y1={y} y2={y} stroke="var(--border)" strokeDasharray="4 4" />;
        })}
        <path d={viewsPath} fill="none" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" />
        <path d={subsPath} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
        {data.map((d, i) => (
          <g key={d.label}>
            <circle cx={x(i)} cy={yViews(d.views)} r="4" fill="var(--primary)" />
            <circle cx={x(i)} cy={ySubs(d.subs)} r="4" fill="var(--accent)" />
            <text x={x(i)} y={height - 10} textAnchor="middle" fontSize="11" fill="var(--muted-foreground)">
              {d.label}
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-2 flex gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5"><span className="inline-block h-2 w-2 rounded-full bg-primary" /> Views</span>
        <span className="inline-flex items-center gap-1.5"><span className="inline-block h-2 w-2 rounded-full bg-accent" /> New subscribers</span>
      </div>
    </div>
  );
}
