"use client";

import { ReactNode } from "react";
import { MarketingNavigation } from "./marketing-navigation";
import { MarketingFooter } from "./marketing-footer";

interface MarketingLayoutProps {
  children: ReactNode;
}

export function MarketingLayout({ children }: MarketingLayoutProps) {
  return (
    <div className="min-h-screen bg-velirion-void text-white">
      <MarketingNavigation />
      <main className="bg-velirion-void">{children}</main>
      <MarketingFooter />
    </div>
  );
}
