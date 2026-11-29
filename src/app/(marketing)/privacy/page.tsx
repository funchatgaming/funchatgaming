import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader title="Privacy Policy" description="Last updated: November 2026 · Phase 1 prototype" badge="Legal" />
      <Card className="mt-8">
        <CardContent className="space-y-5 text-sm leading-relaxed text-muted-foreground">
          <p><strong className="text-foreground">1. Phase 1 scope.</strong> FUNCHATGAMING Phase 1 is a static frontend prototype hosted on GitHub Pages. It does not collect accounts, passwords or payment data, and it makes no live social or video API calls.</p>
          <p><strong className="text-foreground">2. Demo data.</strong> All channels, videos, comments and users shown in the prototype are fictional demo data created for UI development. They do not represent real people or real accounts.</p>
          <p><strong className="text-foreground">3. Local storage.</strong> The theme preference (light/dark) is stored in your browser&apos;s local storage only. No analytics cookies are set by Phase 1.</p>
          <p><strong className="text-foreground">4. Supabase (future).</strong> When Supabase is connected in Phase 2, only the publishable key will be used in the browser, with Row Level Security enabled. Secret keys will never be shipped to the browser.</p>
          <p><strong className="text-foreground">5. Third parties.</strong> GitHub Pages serves this site. YouTube, Meta, TikTok, Telegram and WhatsApp integrations are UI placeholders in Phase 1 and are not connected.</p>
          <p><strong className="text-foreground">6. Contact.</strong> For privacy questions, contact hello@funchatgaming.demo. This policy will be updated before any commercial launch.</p>
        </CardContent>
      </Card>
    </div>
  );
}
