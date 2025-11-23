"use client";

import { motion } from "framer-motion";
import { Check, ExternalLink, Zap, Vote, Users, Lock, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TokenDeepDive() {
  const utilityFeatures = [
    {
      title: "Staking Participation",
      description: "Deposit tokens in tiered staking pools to earn 8-25% annual yields distributed daily. Rewards compound automatically if enabled.",
      icon: Zap,
      color: "text-velirion-growth",
    },
    {
      title: "Governance Rights",
      description: "Submit and vote on protocol proposals including token burns, treasury allocation, development priorities, and partnership decisions.",
      icon: Vote,
      color: "text-velirion-dawn",
    },
    {
      title: "Referral Revenue",
      description: "Generate unique referral links to earn 5% commission on direct presale purchases, plus additional revenue from extended network activity.",
      icon: Users,
      color: "text-velirion-surge",
    },
    {
      title: "Presale Access",
      description: "Early participants receive preferential pricing across 10 presale phases before public market launch and exchange listings.",
      icon: Lock,
      color: "text-velirion-dawn",
    },
    {
      title: "Cross-Chain Trading",
      description: "Trade on Ethereum-based decentralized exchanges immediately, with Solana integration scheduled for Q2 2025 deployment.",
      icon: Globe,
      color: "text-velirion-surge",
    },
  ];

  return (
    <section id="token" className="py-32 bg-velirion-void relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-white mb-6">
            Built to Last. Built to Earn. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-velirion-dawn to-velirion-surge">
              Built to Scale.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          {/* Left Panel - Sticky */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-8">
            <div className="relative aspect-square rounded-full bg-gradient-to-br from-velirion-dawn/20 via-velirion-surge/20 to-velirion-growth/20 blur-3xl absolute inset-0" />
            
            <div className="relative p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
              <div className="flex items-center justify-center mb-8">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-velirion-dawn to-velirion-surge animate-pulse flex items-center justify-center shadow-2xl shadow-velirion-dawn/50">
                  <span className="font-display font-semibold text-4xl text-white">VLR</span>
                </div>
              </div>

              <div className="space-y-6 text-center">
                <div>
                  <p className="text-sm text-white/60 uppercase tracking-wider mb-1">Total Supply</p>
                  <p className="text-3xl font-semibold text-white font-mono">100,000,000</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                  <div>
                    <p className="text-xs text-white/50 mb-1">Current Price</p>
                    <p className="text-xl font-semibold text-white">$0.08</p>
                  </div>
                  <div>
                    <p className="text-xs text-white/50 mb-1">Projected Cap</p>
                    <p className="text-xl font-semibold text-white">$8M</p>
                  </div>
                </div>

                <div className="pt-6">
                  <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 text-white group">
                    View Contract
                    <ExternalLink className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Button>
                  <p className="text-xs text-velirion-growth mt-3 flex items-center justify-center">
                    <Check className="w-3 h-3 mr-1" /> Verified on Etherscan
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Scrolling Content */}
          <div className="lg:col-span-7 space-y-12">
            {/* Utility Matrix */}
            <div className="space-y-8">
              <h3 className="text-2xl font-semibold text-white mb-8 flex items-center">
                <span className="w-8 h-1 bg-velirion-surge rounded-full mr-4" />
                Utility Framework
              </h3>
              
              <div className="grid gap-6">
                {utilityFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-2 rounded-lg bg-white/5 ${feature.color}`}>
                        <feature.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-2">{feature.title}</h4>
                        <p className="text-white/70 leading-relaxed text-sm">{feature.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Network Infrastructure */}
            <div className="pt-12 border-t border-white/10">
               <h3 className="text-2xl font-semibold text-white mb-8 flex items-center">
                <span className="w-8 h-1 bg-velirion-growth rounded-full mr-4" />
                Network Infrastructure
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Ethereum Card */}
                <div className="p-6 rounded-2xl bg-gradient-to-br from-[#627EEA]/20 to-transparent border border-[#627EEA]/30">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-[#627EEA] flex items-center justify-center text-white font-semibold">E</div>
                    <h4 className="font-semibold text-white">Ethereum</h4>
                    <span className="ml-auto text-xs font-semibold px-2 py-1 rounded bg-[#627EEA]/20 text-[#627EEA]">Primary</span>
                  </div>
                  <ul className="space-y-3 text-sm text-white/70">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#627EEA]" />
                      Contract: 0x742d...9a3f
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#627EEA]" />
                      Network: Mainnet
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#627EEA]" />
                      DEX: Uniswap V3 Locked
                    </li>
                  </ul>
                </div>

                {/* Solana Card */}
                <div className="p-6 rounded-2xl bg-gradient-to-br from-[#14F195]/20 to-transparent border border-[#14F195]/30 opacity-80">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-[#14F195] flex items-center justify-center text-black font-semibold">S</div>
                    <h4 className="font-semibold text-white">Solana</h4>
                    <span className="ml-auto text-xs font-semibold px-2 py-1 rounded bg-[#14F195]/20 text-[#14F195]">Q2 2025</span>
                  </div>
                  <ul className="space-y-3 text-sm text-white/70">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#14F195]" />
                      SPL Token Program
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#14F195]" />
                      Wormhole Bridge
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#14F195]" />
                      Raydium Liquidity
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
