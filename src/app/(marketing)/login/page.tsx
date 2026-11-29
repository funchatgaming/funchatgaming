"use client";

import Link from "next/link";
import { useState } from "react";
import { Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function LoginPage() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 sm:px-6">
      <div className="w-full text-center">
        <Badge tone="warning">Visual only — Phase 1</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight">Welcome back</h1>
        <p className="mt-2 text-sm text-muted-foreground">Log in to FUNCHATGAMING. Real authentication arrives in Phase 2.</p>
      </div>
      <Card className="mt-8 w-full">
        <CardContent>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-5"
          >
            <div>
              <Label htmlFor="login-email">Email</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="login-email" type="email" placeholder="you@example.com" className="pl-9" required />
              </div>
            </div>
            <div>
              <Label htmlFor="login-password">Password</Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="login-password" type="password" placeholder="••••••••" className="pl-9" required />
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">Do not enter a real password — this prototype does not store or send it anywhere.</p>
            </div>
            {submitted ? (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm">
                <Badge tone="warning">Demo only</Badge>
                <p className="mt-2">This is a visual login page. No authentication was performed. Open the demo studio instead:</p>
                <Link href="/dashboard/" className="mt-2 inline-block font-semibold text-primary hover:underline">Go to Creator Studio →</Link>
              </div>
            ) : null}
            <Button type="submit" size="lg" className="w-full">Log in (demo)</Button>
            <p className="text-center text-sm text-muted-foreground">
              New to FUNCHATGAMING? <Link href="/register/" className="font-semibold text-primary hover:underline">Create an account</Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
