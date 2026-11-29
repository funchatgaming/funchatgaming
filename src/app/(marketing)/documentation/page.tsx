import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Code2, Rocket, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = { title: "Documentation" };

export default function DocumentationPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        title="Documentation"
        description="Everything you need to run, deploy and extend FUNCHATGAMING. Phase 1 covers setup and the static prototype; Phase 2 docs will cover live integrations."
        badge="Guides"
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {[
          { icon: Rocket, title: "Quick start", text: "Clone the repo, install Node 22, run npm install and npm run dev. The studio opens at localhost:3000.", href: "/documentation/" },
          { icon: Code2, title: "Project structure", text: "App Router with (marketing), (dashboard) and admin route groups. Shared UI in src/components, domain modules in src/modules.", href: "/documentation/" },
          { icon: Shield, title: "Security & Supabase", text: "Only the publishable key is used in the browser. Secrets live in Edge Function secrets. RLS must be enabled before any live data.", href: "/documentation/" },
          { icon: BookOpen, title: "Deployment", text: "GitHub Actions builds the static export and deploys to GitHub Pages. Commercial hosting must change before launch.", href: "/documentation/" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title}>
              <CardContent className="space-y-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
                <h2 className="font-semibold">{item.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="mt-8">
        <CardContent className="space-y-4">
          <h2 className="text-lg font-bold">Local development</h2>
          <pre className="overflow-x-auto rounded-xl bg-muted p-4 font-mono text-xs leading-relaxed sm:text-sm">{`# Prerequisites: Node.js 22, npm, Git
git clone https://github.com/funchatgaming/funchatgaming.git
cd funchatgaming
npm install
cp .env.example .env.local   # fill in Supabase keys when ready
npm run dev                  # http://localhost:3000

# Quality gates (must pass before merge)
npm run lint
npm run typecheck
npm test
npm run build                # static export to out/`}</pre>
          <h2 className="pt-2 text-lg font-bold">GitHub Pages deployment</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Push to <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">main</code> and GitHub Actions builds with{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">GITHUB_ACTIONS=true</code>, which sets{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">basePath: /funchatgaming</code>. The site publishes to{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">https://funchatgaming.github.io/funchatgaming/</code>.
            Enable Pages in Settings → Pages → GitHub Actions.
          </p>
          <h2 className="pt-2 text-lg font-bold">What Phase 1 does NOT do</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
            <li>No real login, OAuth or password handling (GitHub Pages is static-only).</li>
            <li>No YouTube / Meta / TikTok / Telegram / WhatsApp API calls.</li>
            <li>No uploads, publishing or payments.</li>
            <li>All data is demo data, clearly labelled in the UI.</li>
          </ul>
          <Link href="/dashboard/" className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground hover:opacity-90">
            Open the demo studio <ArrowRight className="h-4 w-4" />
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
