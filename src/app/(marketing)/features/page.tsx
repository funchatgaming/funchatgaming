import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, Bell, CalendarDays, Clapperboard, MessageSquare, PlaySquare, Radio, Share2, Sparkles, UploadCloud, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Features" };

const features = [
  { icon: PlaySquare, title: "Video Manager", text: "Browse, filter and manage long-form videos with publish states, views and engagement in one table.", href: "/dashboard/videos/" },
  { icon: Zap, title: "Shorts Manager", text: "Track short-form performance and hooks across your Shorts library.", href: "/dashboard/shorts/" },
  { icon: UploadCloud, title: "Upload Studio", text: "A polished upload interface with metadata, visibility and scheduling — visual in Phase 1.", href: "/dashboard/upload/" },
  { icon: CalendarDays, title: "Content Calendar", text: "Plan videos, Shorts, lives and posts across the week.", href: "/dashboard/calendar/" },
  { icon: MessageSquare, title: "Comments", text: "Moderate and reply to comments with sentiment labels and pinning.", href: "/dashboard/comments/" },
  { icon: Clapperboard, title: "Playlists", text: "Organise series and collections with visibility controls.", href: "/dashboard/playlists/" },
  { icon: Radio, title: "Live Streaming", text: "Schedule streams, review chat highlights and VOD performance.", href: "/dashboard/live/" },
  { icon: BarChart3, title: "Analytics", text: "Views, watch time, subscribers, traffic sources and retention charts.", href: "/dashboard/analytics/" },
  { icon: Sparkles, title: "AI Content Studio", text: "Idea, title and description drafting workspace — ready for Phase 2 AI.", href: "/dashboard/ai-studio/" },
  { icon: Share2, title: "Social Manager", text: "Connect YouTube, Facebook, Instagram, TikTok, Telegram and WhatsApp Business.", href: "/dashboard/social/" },
  { icon: Bell, title: "Notifications", text: "Processing, milestones and quota alerts in one inbox.", href: "/dashboard/notifications/" },
  { icon: PlaySquare, title: "YouTube Dashboard", text: "Channel overview with growth, top content and recent activity.", href: "/dashboard/youtube/" },
];

export default function FeaturesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        title="Features"
        description="Every module below is fully designed in Phase 1 with demo data. Live connections, uploads and publishing arrive in Phase 2 on a backend-capable host."
        badge="Phase 1 — UI ready"
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card key={feature.title}>
              <CardContent className="space-y-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="font-semibold">{feature.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
                <Link href={feature.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                  Open module <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>
      <div className="mt-12 rounded-2xl border border-border bg-card p-6 text-center sm:p-10">
        <h2 className="text-2xl font-bold">See it in action</h2>
        <p className="mx-auto mt-2 max-w-xl text-muted-foreground">The Creator Studio is fully navigable with demo data — try every module before Phase 2 connects real accounts.</p>
        <Link href="/dashboard/" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90">
          Open Creator Studio <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
