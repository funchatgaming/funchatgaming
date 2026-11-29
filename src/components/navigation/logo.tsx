import Link from "next/link";
import { Gamepad2 } from "lucide-react";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label="FUNCHATGAMING home">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <Gamepad2 className="h-5 w-5" />
      </span>
      {!compact ? (
        <span className="leading-tight">
          <span className="block text-sm font-extrabold tracking-wide">FUNCHATGAMING</span>
          <span className="block text-[11px] font-medium uppercase tracking-widest text-muted-foreground">Creator Studio</span>
        </span>
      ) : null}
    </Link>
  );
}
