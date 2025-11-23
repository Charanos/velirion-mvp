"use client";

import { motion } from "framer-motion";
import { Users, Network, ArrowRight, Zap, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ReferralSection() {
  return (
    <section className="py-32 bg-velirion-void relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-velirion-surge/20 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-white mb-6">
            Your Network Is <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-velirion-surge to-velirion-dawn">
              Your Net Worth.
            </span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Earn 5% commission on every presale purchase in your network. Plus, get a 
            10% boost on your own staking rewards for every active referral.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Network Visualization */}
          <div className="relative">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Central Node (You) */}
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="absolute top-1/4 left-1/2 -translate-x-1/2 z-20"
              >
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-velirion-surge to-velirion-dawn p-1 shadow-xl shadow-velirion-surge/30">
                    <div className="w-full h-full rounded-full bg-velirion-void flex items-center justify-center border-4 border-white/10">
                      <span className="font-semibold text-white">You</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Tier 1 Nodes */}
              <div className="absolute top-1/2 left-0 w-full flex justify-between px-8 z-10">
                {[1, 2].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col items-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-velirion-surge/20 border-2 border-velirion-surge/50 flex items-center justify-center backdrop-blur-sm mb-2">
                      <span className="font-semibold text-velirion-surge">5%</span>
                    </div>
                    <span className="text-xs text-white/60">Tier 1</span>
                  </motion.div>
                ))}
              </div>

              {/* Tier 2 Nodes */}
              <div className="absolute bottom-1/4 left-0 w-full flex justify-between px-2">
                {[1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-col items-center"
                  >
                    <div className="w-12 h-12 rounded-full bg-velirion-growth/20 border-2 border-velirion-growth/50 flex items-center justify-center backdrop-blur-sm mb-2">
                      <span className="font-semibold text-xs text-velirion-growth">2%</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Connecting Lines (SVG) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                {/* Lines would go here - simplified for code brevity */}
                <path d="M220 100 L80 200" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                <path d="M220 100 L360 200" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                <path d="M80 200 L40 300" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                <path d="M80 200 L120 300" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                <path d="M360 200 L320 300" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                <path d="M360 200 L400 300" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
              </svg>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="space-y-12">
            <div className="space-y-8">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-velirion-surge/10 flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-velirion-surge" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">3-Tier Commission Structure</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Earn 5% from direct referrals, 2% from their referrals, and 1% from the third tier. 
                    Your earning potential grows exponentially with your network.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-velirion-growth/10 flex items-center justify-center shrink-0">
                  <Zap className="w-6 h-6 text-velirion-growth" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Staking APR Boost</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Get +10% APR bonus on your own stakes for every active referral. 
                    3 referrals = 50% effective APR on Elite tier.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-br from-velirion-surge/10 to-velirion-dawn/10 border border-white/10">
              <h4 className="font-semibold text-white mb-6 flex items-center">
                <Share2 className="w-5 h-5 mr-2 text-velirion-surge" />
                Start Earning Today
              </h4>
              
              <div className="flex gap-4">
                <div className="flex-grow p-4 rounded-xl bg-black/20 border border-white/10 font-mono text-sm text-white/60 truncate">
                  velirion.com/join?ref=your_wallet
                </div>
                <Button className="bg-velirion-surge hover:bg-velirion-surge/90 text-velirion-void font-semibold">
                  Copy
                </Button>
              </div>
              
              <div className="mt-6 pt-6 border-t border-white/10 flex justify-between items-center">
                <div className="text-xs text-white/40">
                  *Active referral = Holds 500+ VLR
                </div>
                <Button variant="link" className="text-velirion-surge p-0 h-auto">
                  View Dashboard <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
