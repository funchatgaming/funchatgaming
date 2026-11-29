import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Gamepad2, Heart, Shield, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        title="About FUNCHATGAMING"
        description="FUNCHATGAMING is a creator studio built for gaming creators — streamers, YouTubers and community builders who want one calm workspace for content, analytics and socials."
        badge="Our story"
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardContent className="space-y-4">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Gamepad2 className="h-6 w-6" /></span>
            <h2 className="text-xl font-bold">Why we built it</h2>
            <p className="leading-relaxed text-muted-foreground">
              Gaming creators juggle too many tabs: uploads in one place, analytics in another, comments everywhere else. FUNCHATGAMING brings the daily workflow together — plan, publish, moderate and measure — without the clutter.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Phase 1 is a polished static prototype with clearly labelled demo data. Phase 2 will connect real accounts on a backend-capable host, with proper security and permissions.
            </p>
          </CardContent>
        </Card>
        <div className="grid gap-4">
          {[
            { icon: Users, title: "Creator-first", text: "Designed around the daily rhythm of a gaming channel — series, Shorts, lives and community." },
            { icon: Shield, title: "Honest by default", text: "No fake connections, no fake success messages. Demo data is always labelled." },
            { icon: Heart, title: "Community powered", text: "Built for chat, comments and the people who show up every stream." },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title}>
                <CardContent className="flex gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
      <div className="mt-12 rounded-2xl border border-border bg-card p-6 text-center sm:p-10">
        <h2 className="text-2xl font-bold">Join the studio</h2>
        <p className="mx-auto mt-2 max-w-xl text-muted-foreground">Explore the demo studio today, or read the docs to see where Phase 1 ends and Phase 2 begins.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link href="/dashboard/" className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90">Open Studio <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/documentation/" className="rounded-xl border border-border px-6 py-3 font-semibold hover:bg-muted">Read the docs</Link>
        </div>
      </div>
    </div>
  );
}
