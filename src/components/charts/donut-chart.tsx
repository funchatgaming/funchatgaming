export function DonutChart({ segments }: { segments: { label: string; value: number; color: string }[] }) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const dashes = segments.map((segment) => (segment.value / total) * circumference);
  const offsets = dashes.map((_, index) => dashes.slice(0, index).reduce((sum, value) => sum + value, 0));
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row">
      <svg width="140" height="140" viewBox="0 0 140 140" role="img" aria-label="Donut chart (demo data)">
        <circle cx="70" cy="70" r={radius} fill="none" stroke="var(--muted)" strokeWidth="18" />
        {segments.map((segment, index) => (
          <circle
            key={segment.label}
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke={segment.color}
            strokeWidth="18"
            strokeDasharray={`${dashes[index]} ${circumference - dashes[index]}`}
            strokeDashoffset={-offsets[index]}
            transform="rotate(-90 70 70)"
          />
        ))}
        <text x="70" y="66" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--foreground)">
          {total}
        </text>
        <text x="70" y="84" textAnchor="middle" fontSize="10" fill="var(--muted-foreground)">
          total
        </text>
      </svg>
      <ul className="space-y-2 text-sm">
        {segments.map((segment) => (
          <li key={segment.label} className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: segment.color }} />
            <span>{segment.label}</span>
            <span className="font-mono text-muted-foreground">{segment.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
