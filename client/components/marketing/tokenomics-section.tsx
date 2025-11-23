"use client";

import { motion } from "framer-motion";
import { Flame, TrendingDown, Lock } from "lucide-react";

export function TokenomicsSection() {
  const distribution = [
    { label: "Presale", value: 40, color: "bg-velirion-dawn", text: "text-velirion-dawn" },
    { label: "Staking", value: 25, color: "bg-velirion-surge", text: "text-velirion-surge" },
    { label: "Liquidity", value: 20, color: "bg-velirion-growth", text: "text-velirion-growth" },
    { label: "Team", value: 10, color: "bg-white/40", text: "text-white/40" },
    { label: "Treasury", value: 5, color: "bg-white/20", text: "text-white/20" },
  ];

  return (
    <section className="py-32 bg-velirion-void relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-velirion-void via-velirion-dawn/5 to-velirion-void pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-white mb-6">
            Deflationary by Design. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-velirion-dawn to-velirion-surge">
              Built to Appreciate.
            </span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            A carefully balanced economy with progressive supply reduction and long-term 
            incentives for holders.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Distribution Donut */}
          <div className="relative">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* CSS Conic Gradient for Donut Chart */}
              <div 
                className="absolute inset-0 rounded-full p-8"
                style={{
                  background: `conic-gradient(
                    var(--velirion-dawn) 0% 40%,
                    var(--velirion-surge) 40% 65%,
                    var(--velirion-growth) 65% 85%,
                    rgba(255,255,255,0.4) 85% 95%,
                    rgba(255,255,255,0.2) 95% 100%
                  )`
                }}
              >
                <div className="absolute inset-2 bg-velirion-void rounded-full z-10 flex flex-col items-center justify-center">
                  <span className="text-white/60 text-sm uppercase tracking-wider mb-1">Total Supply</span>
                  <span className="text-4xl font-semibold text-white font-mono">100M</span>
                  <span className="text-velirion-surge font-semibold text-lg">VLR</span>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="grid grid-cols-2 gap-4 mt-8 max-w-md mx-auto">
              {distribution.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${item.color}`} />
                    <span className="text-white/80 text-sm font-medium">{item.label}</span>
                  </div>
                  <span className={`font-semibold ${item.text}`}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Burn Mechanics */}
          <div className="space-y-8">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-orange-500/10 to-red-600/10 border border-orange-500/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-20">
                <Flame className="w-32 h-32 text-orange-500" />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-orange-500/20 text-orange-500">
                    <Flame className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white">Burn Mechanism</h3>
                </div>

                <div className="space-y-6">
                  <div>
                    <p className="text-4xl font-semibold text-white mb-1">0.5%</p>
                    <p className="text-white/60 text-sm">Burned on every transaction</p>
                  </div>

                  <div className="space-y-3 pt-6 border-t border-white/10">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/60">Total Burned</span>
                      <span className="text-orange-400 font-mono">340,000 VLR</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/60">Monthly Rate</span>
                      <span className="text-white font-mono">~50,000 VLR</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/60">2030 Target Supply</span>
                      <span className="text-velirion-growth font-semibold font-mono">&lt; 85,000,000 VLR</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <Lock className="w-6 h-6 text-velirion-growth mb-4" />
                <h4 className="font-semibold text-white mb-2">Liquidity Locked</h4>
                <p className="text-sm text-white/60">2 years minimum lock on Uniswap & Raydium pools</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <TrendingDown className="w-6 h-6 text-velirion-surge mb-4" />
                <h4 className="font-semibold text-white mb-2">Anti-Dump</h4>
                <p className="text-sm text-white/60">Team tokens vested over 4 years with 2-year cliff</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
