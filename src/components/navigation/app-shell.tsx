"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Menu, Search, X } from "lucide-react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { adminNav, creatorNav } from "./dashboard-nav";
import { Badge } from "@/components/ui/badge";

export function AppShell({
  variant,
  sectionLabel,
  children,
}: {
  variant: "creator" | "admin";
  sectionLabel: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const nav = variant === "admin" ? adminNav : creatorNav;

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-border px-4">
        <Logo />
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        <p className="px-3 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{sectionLabel}</p>
        <nav className="space-y-1" aria-label={sectionLabel}>
          {nav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || (item.href !== "/dashboard/" && item.href !== "/admin/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="border-t border-border p-4">
        <div className="rounded-xl bg-muted p-3">
          <p className="text-xs font-semibold">Phase 1 prototype</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Demo data only. No real integrations are connected.</p>
          <Badge tone="info" className="mt-2">Demo</Badge>
        </div>
        <Link href="/" className="mt-3 block rounded-lg border border-border px-3 py-2 text-center text-sm font-medium hover:bg-muted">
          ← Back to website
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="flex h-16 items-center gap-3 border-b border-border bg-card px-4 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border"
        >
          <Menu className="h-5 w-5" />
        </button>
        <Logo compact />
        <span className="text-sm font-bold">FUNCHATGAMING</span>
        <div className="ml-auto"><ThemeToggle /></div>
      </div>

      <div className="lg:grid lg:grid-cols-[260px_1fr]">
        <aside className="sticky top-0 hidden h-screen border-r border-border bg-card lg:block">{sidebar}</aside>
        <div className="min-w-0">
          <header className="sticky top-0 z-30 hidden h-16 items-center gap-3 border-b border-border bg-background/85 px-6 backdrop-blur lg:flex">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search videos, comments, users… (demo)"
                aria-label="Search (demo)"
                className="h-10 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm placeholder:text-muted-foreground"
              />
            </div>
            <div className="ml-auto flex items-center gap-2">
              <ThemeToggle />
              <Link href="/dashboard/notifications/" className="inline-flex h-9 items-center rounded-lg border border-border bg-card px-3 text-sm font-medium hover:bg-muted">
                Notifications
              </Link>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-card py-1.5 pl-1.5 pr-3">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">FC</span>
                <span className="text-sm font-medium">Demo Owner</span>
              </div>
            </div>
          </header>
          <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} aria-hidden="true" />
          <aside className="absolute inset-y-0 left-0 w-72 border-r border-border bg-card">{sidebar}</aside>
        </div>
      ) : null}
    </div>
  );
}
