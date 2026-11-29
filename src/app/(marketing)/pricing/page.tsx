import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Pricing" };

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    description: "For trying the studio and growing a new channel.",
    features: ["1 channel", "Video & Shorts manager", "Basic analytics", "Content calendar", "Community support"],
    cta: "Start free (demo)",
    href: "/register/",
    featured: false,
  },
  {
    name: "Creator",
    price: "$12",
    period: "per month",
    description: "For growing gaming creators who publish weekly.",
    features: ["3 channels", "Advanced analytics & exports", "AI Content Studio", "Social Manager (all platforms)", "Priority support"],
    cta: "Choose Creator (demo)",
    href: "/register/",
    featured: true,
  },
  {
    name: "Team",
    price: "$29",
    period: "per month",
    description: "For teams, networks and multi-channel operations.",
    features: ["Unlimited channels", "Roles & permissions", "API quota monitoring", "Audit logs", "Dedicated support"],
    cta: "Choose Team (demo)",
    href: "/contact/",
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        title="Pricing"
        description="Simple pricing that scales with your channel. Phase 1 is free to explore — checkout arrives in Phase 2."
        badge="Demo pricing"
      />
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name} className={plan.featured ? "border-primary shadow-lg" : ""}>
            <CardContent className="flex h-full flex-col space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">{plan.name}</h2>
                {plan.featured ? <Badge tone="default">Most popular</Badge> : null}
              </div>
              <div>
                <p className="text-4xl font-extrabold">{plan.price}</p>
                <p className="text-sm text-muted-foreground">{plan.period}</p>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{plan.description}</p>
              <ul className="flex-1 space-y-2.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href={plan.href} className={`rounded-xl px-4 py-3 text-center font-semibold ${plan.featured ? "bg-primary text-primary-foreground hover:opacity-90" : "border border-border hover:bg-muted"}`}>
                {plan.cta}
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">Prices are illustrative for Phase 1. No payments are processed on GitHub Pages.</p>
    </div>
  );
}
