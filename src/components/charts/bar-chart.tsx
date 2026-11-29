interface Bar {
  label: string;
  value: number;
}

export function BarChart({ data }: { data: Bar[] }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="flex h-48 items-end gap-2 sm:gap-3" role="img" aria-label="Bar chart (demo data)">
      {data.map((item) => (
        <div key={item.label} className="flex flex-1 flex-col items-center gap-2">
          <span className="text-xs font-medium">{item.value}</span>
          <div className="flex w-full items-end justify-center">
            <div
              className="w-full max-w-10 rounded-t-md bg-primary/80"
              style={{ height: `${Math.max(8, (item.value / max) * 140)}px` }}
              title={`${item.label}: ${item.value}`}
            />
          </div>
          <span className="text-xs text-muted-foreground">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
