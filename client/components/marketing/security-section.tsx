"use client";

import { motion } from "framer-motion";
import { Shield, Lock, CheckCircle2, FileCode, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SecuritySection() {
  return (
    <section id="security" className="py-32 bg-velirion-void relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-white mb-6">
            Audited. Verified. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-velirion-surge to-velirion-growth">
              Multisig-Secured.
            </span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Security isn't an afterthought. It's our foundation. Fully audited contracts 
            and community-controlled treasury management.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Column 1: Audits */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
          >
            <div className="w-14 h-14 rounded-2xl bg-velirion-surge/20 flex items-center justify-center mb-6">
              <Shield className="w-8 h-8 text-velirion-surge" />
            </div>
            
            <h3 className="text-2xl font-semibold text-white mb-2">Smart Contract Audit</h3>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-4xl font-semibold text-velirion-surge">94</span>
              <span className="text-white/40 text-sm font-medium mt-2">/ 100 Score</span>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/60">Critical Issues</span>
                <span className="text-velirion-growth font-semibold">0 Found</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/60">High-Risk Issues</span>
                <span className="text-velirion-growth font-semibold">0 Found</span>
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="w-[94%] h-full bg-velirion-surge" />
              </div>
            </div>

            <Button variant="outline" className="w-full border-velirion-surge/30 hover:bg-velirion-surge/10 text-velirion-surge group">
              View Audit Report
              <ExternalLink className="ml-2 w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </motion.div>

          {/* Column 2: Transparency */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
          >
            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
              <FileCode className="w-8 h-8 text-white" />
            </div>
            
            <h3 className="text-2xl font-semibold text-white mb-2">100% Open Source</h3>
            <p className="text-white/60 mb-6">
              Every line of code is public. Verified on Etherscan and available on GitHub.
            </p>

            <div className="space-y-3 mb-8">
              {[
                { label: "Token Contract", status: "Verified" },
                { label: "Presale Contract", status: "Verified" },
                { label: "Staking Contract", status: "Verified" }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                  <span className="text-sm text-white/80">{item.label}</span>
                  <div className="flex items-center gap-1 text-xs text-velirion-growth font-semibold uppercase">
                    <CheckCircle2 className="w-3 h-3" /> {item.status}
                  </div>
                </div>
              ))}
            </div>

            <Button variant="outline" className="w-full border-white/20 hover:bg-white/10 text-white">
              View GitHub Repo
            </Button>
          </motion.div>

          {/* Column 3: Architecture */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
          >
            <div className="w-14 h-14 rounded-2xl bg-velirion-growth/20 flex items-center justify-center mb-6">
              <Lock className="w-8 h-8 text-velirion-growth" />
            </div>
            
            <h3 className="text-2xl font-semibold text-white mb-2">Multisig Treasury</h3>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-4xl font-semibold text-velirion-growth">5/7</span>
              <span className="text-white/40 text-sm font-medium mt-2">Signatures</span>
            </div>

            <div className="space-y-4 mb-8">
              <ul className="space-y-3">
                {[
                  "48-hour Timelock",
                  "Public Transaction Log",
                  "Reentrancy Guards",
                  "Emergency Pause"
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-white/70">
                    <div className="w-1.5 h-1.5 rounded-full bg-velirion-growth" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <Button variant="outline" className="w-full border-velirion-growth/30 hover:bg-velirion-growth/10 text-velirion-growth group">
              View Treasury Wallet
              <ExternalLink className="ml-2 w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
