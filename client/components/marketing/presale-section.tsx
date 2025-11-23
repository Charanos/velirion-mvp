"use client";

import { motion } from "framer-motion";
import { Check, Clock, ChevronRight, AlertCircle, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export function PresaleSection() {
  const phases = [
    { number: 1, price: "0.05", status: "completed", label: "Sold Out" },
    { number: 2, price: "0.06", status: "completed", label: "Sold Out" },
    { number: 3, price: "0.08", status: "active", label: "Active Now" },
    { number: 4, price: "0.09", status: "upcoming", label: "Next" },
    { number: 5, price: "0.11", status: "upcoming", label: "Upcoming" },
    { number: 10, price: "0.25", status: "upcoming", label: "Final" },
  ];

  return (
    <section id="presale" className="py-32 bg-velirion-void relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-0 w-full h-1/2 bg-gradient-to-t from-velirion-dawn/10 to-transparent pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-white mb-6">
            10 Phases. Zero Manipulation. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-velirion-surge to-velirion-growth">
              Maximum Transparency.
            </span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Anti-bot contracts, public vesting, and time-locked phases you can trust. 
            Early participants secure the best possible entry price.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Phase Timeline */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              {phases.map((phase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center p-4 rounded-xl border ${
                    phase.status === "active" 
                      ? "bg-velirion-surge/10 border-velirion-surge/50 shadow-lg shadow-velirion-surge/10" 
                      : "bg-white/5 border-white/10 opacity-70"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                    phase.status === "completed" ? "bg-velirion-growth text-velirion-void" :
                    phase.status === "active" ? "bg-velirion-surge text-velirion-void animate-pulse" :
                    "bg-white/10 text-white/40"
                  }`}>
                    {phase.status === "completed" ? <Check className="w-5 h-5" /> : phase.number}
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex items-center justify-between">
                      <p className={`font-semibold ${phase.status === "active" ? "text-white" : "text-white/70"}`}>
                        Phase {phase.number}
                      </p>
                      <span className={`text-sm ${
                        phase.status === "active" ? "text-velirion-surge font-semibold" : "text-white/40"
                      }`}>
                        ${phase.price}
                      </span>
                    </div>
                  </div>

                  <div className="ml-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      phase.status === "completed" ? "bg-velirion-growth/20 text-velirion-growth" :
                      phase.status === "active" ? "bg-velirion-surge/20 text-velirion-surge" :
                      "bg-white/10 text-white/40"
                    }`}>
                      {phase.label}
                    </span>
                  </div>
                </motion.div>
              ))}
              <div className="text-center text-white/40 text-sm pt-2">
                + 4 more phases scaling to $0.25
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-velirion-dawn/10 border border-velirion-dawn/20">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-velirion-dawn shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-white mb-1">Fair Vesting Schedule</h4>
                  <p className="text-sm text-white/70">
                    20% unlock at TGE, then linear vesting over 6 months. 
                    Prevents dumps and protects long-term value.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Active Phase Card */}
          <div className="lg:col-span-7">
            <div className="relative p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl overflow-hidden">
              <div className="absolute top-0 right-0 p-4 bg-velirion-surge/20 rounded-bl-3xl border-b border-l border-velirion-surge/20">
                <div className="flex items-center gap-2 text-velirion-surge font-mono text-sm">
                  <Clock className="w-4 h-4" />
                  <span>48h Remaining</span>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-white mb-2">Phase 3: Community Expansion</h3>
                <p className="text-velirion-surge text-lg font-medium">$0.08 per VLR Token</p>
              </div>

              <div className="space-y-6 mb-10">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white/70">Progress</span>
                    <span className="text-white font-semibold">84.7%</span>
                  </div>
                  <Progress value={84.7} className="h-4 bg-white/10" indicatorClassName="bg-gradient-to-r from-velirion-surge to-velirion-growth" />
                  <div className="flex justify-between text-xs mt-2 text-white/40">
                    <span>$847,291 Raised</span>
                    <span>Target: $1,000,000</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center p-4 rounded-xl bg-white/5">
                  <div>
                    <p className="text-xs text-white/40 mb-1">Current Price</p>
                    <p className="text-lg font-semibold text-white">$0.08</p>
                  </div>
                  <div className="border-x border-white/10">
                    <p className="text-xs text-white/40 mb-1">Next Price</p>
                    <p className="text-lg font-semibold text-velirion-growth">$0.09</p>
                  </div>
                  <div>
                    <p className="text-xs text-white/40 mb-1">Increase</p>
                    <p className="text-lg font-semibold text-velirion-growth">+12.5%</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <Button variant="outline" className="border-white/10 hover:bg-white/5 text-white">
                    ETH
                  </Button>
                  <Button variant="outline" className="border-white/10 hover:bg-white/5 text-white">
                    USDT
                  </Button>
                  <Button variant="outline" className="border-white/10 hover:bg-white/5 text-white">
                    USDC
                  </Button>
                </div>

                <Button size="lg" className="w-full bg-velirion-surge hover:bg-velirion-surge/90 text-velirion-void font-semibold h-14 text-lg">
                  Buy Tokens Now
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
                
                <p className="text-center text-xs text-white/40">
                  Min: $8.00 (100 VLR) • Max: $4,000 (50,000 VLR)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
