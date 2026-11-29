import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader title="Terms of Service" description="Last updated: November 2026 · Phase 1 prototype" badge="Legal" />
      <Card className="mt-8">
        <CardContent className="space-y-5 text-sm leading-relaxed text-muted-foreground">
          <p><strong className="text-foreground">1. Prototype status.</strong> FUNCHATGAMING Phase 1 is a non-commercial prototype for design and development. It is not a finished SaaS product and must not be used for sensitive transactions.</p>
          <p><strong className="text-foreground">2. Demo content.</strong> All videos, comments, users and metrics in the prototype are fictional. Do not rely on them for business decisions.</p>
          <p><strong className="text-foreground">3. Hosting.</strong> GitHub Pages is used for static hosting only. Commercial use requires moving to a backend-capable host before launch, in line with GitHub Pages terms.</p>
          <p><strong className="text-foreground">4. Integrations.</strong> YouTube, Facebook, Instagram, TikTok, Telegram and WhatsApp modules are placeholders. No connection or publishing is performed in Phase 1.</p>
          <p><strong className="text-foreground">5. Acceptable use.</strong> Do not submit passwords, tokens or personal data through Phase 1 forms. Do not attempt to bypass security controls.</p>
          <p><strong className="text-foreground">6. Changes.</strong> These terms will be replaced with full commercial terms before any paid launch.</p>
        </CardContent>
      </Card>
    </div>
  );
}
