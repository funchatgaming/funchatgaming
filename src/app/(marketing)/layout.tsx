import type { ReactNode } from "react";
import { MarketingHeader } from "@/components/navigation/marketing-header";
import { MarketingFooter } from "@/components/navigation/marketing-footer";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <MarketingHeader />
      <main className="flex-1">{children}</main>
      <MarketingFooter />
    </div>
  );
}
