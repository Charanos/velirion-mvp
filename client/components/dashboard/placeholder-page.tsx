"use client";

import { PageShell } from "@/components/dashboard/page-shell";

interface PlaceholderPageProps {
  title: string;
  description?: string;
}

export function PlaceholderPage({ title, description = "This section is currently under development." }: PlaceholderPageProps) {
  return (
    <PageShell title={title} subtitle={description}>
      <div className="flex flex-col items-center justify-center min-h-[400px] border rounded-lg border-dashed bg-white/5 border-white/10 p-8 text-center">
        <h3 className="text-2xl font-semibold text-white mb-2">{title}</h3>
        <p className="text-white/60 mb-6">{description}</p>
      </div>
    </PageShell>
  );
}
