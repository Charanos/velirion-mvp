"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAccount } from "wagmi";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { WalletButton } from "@/components/wallet/wallet-button";
import { MarketingLayout } from "@/components/marketing/marketing-layout";

export default function JoinPage() {
  const router = useRouter();
  const { address, isConnected } = useAccount();
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, walletAddress: address }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to sign up");
      toast.success("Access granted", { description: "Redirecting to dashboard..." });
      router.push("/dashboard");
    } catch (err: any) {
      toast.error("Signup failed", { description: err.message ?? "Unknown error" });
    } finally {
      setPending(false);
    }
  }

  return (
    <MarketingLayout>
      <section className="mx-auto max-w-xl px-6 py-16 min-h-screen flex items-center">
        <Card className="w-full bg-gradient-to-br from-velirion-void/90 to-velirion-dawn/10 border-velirion-surge/20 text-white backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-heading">Get Access to Velirion Ecosystem</CardTitle>
            <p className="text-sm text-white/70">Sign up with email and optionally connect your wallet. You can change this later.</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <WalletButton />
              {isConnected && (
                <p className="mt-2 text-xs text-velirion-surge/80">Connected: {address}</p>
              )}
            </div>
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wide text-white/60 font-mono">Email</label>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="border-velirion-surge/20 bg-velirion-void/50 text-white placeholder:text-white/40"
                />
              </div>
              <Button type="submit" disabled={pending} className="w-full bg-velirion-dawn hover:bg-velirion-dawn/90">
                {pending ? "Please wait..." : "Enter Ecosystem →"}
              </Button>
              <p className="text-xs text-white/60">
                By continuing, you agree to our Terms and acknowledge the risks of using blockchain applications.
              </p>
            </form>
          </CardContent>
        </Card>
      </section>
    </MarketingLayout>
  );
}
