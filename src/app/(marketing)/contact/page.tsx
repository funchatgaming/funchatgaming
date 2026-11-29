"use client";

import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        title="Contact us"
        description="Questions, feedback or partnership ideas? Send a message — in Phase 1 this form is visual only and does not send email."
        badge="We reply within 2 days"
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardContent>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setSent(true);
              }}
              className="space-y-5"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="contact-name">Name</Label>
                  <Input id="contact-name" placeholder="Your name" required />
                </div>
                <div>
                  <Label htmlFor="contact-email">Email</Label>
                  <Input id="contact-email" type="email" placeholder="you@example.com" required />
                </div>
              </div>
              <div>
                <Label htmlFor="contact-subject">Subject</Label>
                <Input id="contact-subject" placeholder="How can we help?" required />
              </div>
              <div>
                <Label htmlFor="contact-message">Message</Label>
                <Textarea id="contact-message" rows={6} placeholder="Tell us more…" required />
              </div>
              {sent ? (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm">
                  <Badge tone="warning">Demo only</Badge>
                  <p className="mt-2">Thanks! This is a Phase 1 visual form — no message was sent. Email delivery arrives in Phase 2.</p>
                </div>
              ) : null}
              <Button type="submit" size="lg">
                <Send className="h-4 w-4" /> Send message (demo)
              </Button>
            </form>
          </CardContent>
        </Card>
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-primary" />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-sm text-muted-foreground">hello@funchatgaming.demo</p>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-primary" />
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-sm text-muted-foreground">Remote-first · Community worldwide</p>
                </div>
              </div>
              <p className="border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                For security issues, please do not send passwords or tokens via this form. Phase 1 is hosted on GitHub Pages (static only).
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
