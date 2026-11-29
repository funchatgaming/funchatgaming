import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/navigation/logo";
import { LegacyPathRedirect } from "@/components/navigation/legacy-path-redirect";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <Logo />
      <p className="font-mono text-sm text-primary">404</p>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Page not found</h1>
      <p className="max-w-md text-muted-foreground">The page you are looking for does not exist or has moved.</p>
      <LegacyPathRedirect />
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90">Back to home</Link>
        <Link href="/dashboard/" className="rounded-xl border border-border px-5 py-2.5 text-sm font-semibold hover:bg-muted">Open Studio</Link>
      </div>
    </main>
  );
}
