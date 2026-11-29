import Link from "next/link";
import { ArrowRight, BarChart3, CalendarDays, Clapperboard, Gamepad2, PlaySquare, Radio, Share2, Sparkles, UploadCloud, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { DEMO_LABEL, overviewStats } from "@/lib/demo-data";
import { StatCard } from "@/components/ui/stat-card";
import { AnalyticsOverview } from "@/modules/analytics/analytics-overview";

const featureCards = [
  { icon: PlaySquare, title: "Video Manager", text: "Organise long-form videos with statuses, scheduling and performance at a glance." },
  { icon: Zap, title: "Shorts Manager", text: "Track short-form clips, hooks and views without leaving the studio." },
  { icon: Radio, title: "Live Streaming", text: "Plan streams, manage chat highlights and review VOD performance." },
  { icon: BarChart3, title: "Analytics", text: "Views, watch time, subscribers and traffic sources in clear charts." },
  { icon: Sparkles, title: "AI Content Studio", text: "Draft titles, descriptions and ideas — interface ready for Phase 2 AI." },
  { icon: Share2, title: "Social Manager", text: "YouTube, Facebook, Instagram, TikTok, Telegram and WhatsApp in one place." },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-600/15 via-transparent to-transparent" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge tone="info">{DEMO_LABEL}</Badge>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Run your gaming channel from <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">one studio</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              FUNCHATGAMING is a creator studio for gamers and streamers — videos, Shorts, live streams, analytics and socials, designed as one polished workspace.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/dashboard/" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-semibold text-primary-foreground hover:opacity-90">
                Open Creator Studio <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/features/" className="inline-flex h-12 items-center justify-center rounded-xl border border-border bg-card px-6 font-semibold hover:bg-muted">
                Explore features
              </Link>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Phase 1 · Static frontend prototype · No real integrations connected yet</p>
          </div>

          {/* Dashboard preview mock */}
          <div className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500" />
              <span className="h-3 w-3 rounded-full bg-amber-500" />
              <span className="h-3 w-3 rounded-full bg-emerald-500" />
              <span className="ml-3 min-w-0 truncate rounded-md bg-muted px-3 py-1 font-mono text-xs text-muted-foreground">funchatgaming.github.io/funchatgaming/dashboard/</span>
            </div>
            <div className="grid gap-4 p-4 sm:p-6 lg:grid-cols-4">
              <div className="space-y-2 lg:col-span-1">
                {["Overview", "Video Manager", "Shorts", "Analytics", "Social Manager"].map((item, index) => (
                  <div key={item} className={`rounded-lg px-3 py-2.5 text-sm font-medium ${index === 0 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                    {item}
                  </div>
                ))}
              </div>
              <div className="space-y-4 lg:col-span-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  {overviewStats.slice(0, 2).map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-border p-4">
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                      <p className="mt-1 text-xl font-bold">{stat.value}</p>
                      <p className="text-xs text-emerald-600 dark:text-emerald-400">{stat.delta} · demo</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-border p-4">
                  <p className="text-sm font-semibold">Channel growth</p>
                  <div className="mt-3 flex h-24 items-end gap-2" aria-hidden="true">
                    {[32, 41, 38, 52, 61, 74, 68].map((value, index) => (
                      <div key={index} className="flex-1 rounded-t-md bg-primary/80" style={{ height: `${value}%` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {overviewStats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground">All numbers on this page are demo data for Phase 1.</p>
      </section>

      {/* Features */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">Everything a gaming creator needs</h2>
            <p className="mt-3 text-muted-foreground">A complete studio surface — polished now, connected in Phase 2.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featureCards.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title}>
                  <CardContent className="space-y-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-semibold">{feature.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Analytics preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Analytics you can read at a glance</h2>
            <p className="mt-2 text-muted-foreground">Charts, tables and traffic sources — with demo data clearly labelled.</p>
          </div>
          <Link href="/dashboard/analytics/" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-semibold hover:bg-muted">
            View analytics <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <AnalyticsOverview />
      </section>

      {/* Workflow */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight">From idea to publish</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {[
              { icon: Sparkles, step: "01", title: "Create", text: "Draft ideas and scripts in the AI Content Studio." },
              { icon: UploadCloud, step: "02", title: "Upload", text: "Upload videos and Shorts with metadata and scheduling." },
              { icon: CalendarDays, step: "03", title: "Schedule", text: "Plan the week on the content calendar." },
              { icon: BarChart3, step: "04", title: "Grow", text: "Review analytics and double down on what works." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.step}>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Icon className="h-6 w-6 text-primary" />
                      <span className="font-mono text-sm text-muted-foreground">{item.step}</span>
                    </div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.text}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <div className="mt-10 flex flex-col items-center gap-3 text-center">
            <p className="inline-flex items-center gap-2 text-sm text-muted-foreground"><Gamepad2 className="h-4 w-4" /> Built for gaming creators, streamers and community builders.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/register/" className="rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90">Create free account (demo)</Link>
              <Link href="/pricing/" className="rounded-xl border border-border bg-background px-6 py-3 font-semibold hover:bg-muted">See pricing</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">One studio, every platform</h2>
          <p className="mt-3 text-muted-foreground">Integration interfaces are ready in Phase 1. Connections go live in Phase 2 — nothing is faked.</p>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {["YouTube", "Facebook", "Instagram", "TikTok", "Telegram", "WhatsApp Business"].map((platform) => (
            <Badge key={platform} tone="muted" className="px-4 py-1.5 text-sm">{platform} · Phase 2</Badge>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/dashboard/social/" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-semibold hover:bg-muted">
            <Share2 className="h-4 w-4" /> Open Social Manager
          </Link>
          <Link href="/about/" className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-muted-foreground hover:bg-muted">
            <Clapperboard className="h-4 w-4" /> About FUNCHATGAMING
          </Link>
        </div>
      </section>
    </div>
  );
}
