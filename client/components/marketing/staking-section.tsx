"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, TrendingUp, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function StakingSection() {
  const [stakeAmount, setStakeAmount] = useState(10000);
  const [selectedTier, setSelectedTier] = useState("elite");

  const tiers = {
    flexible: { apr: 0.08, label: "Flexible", lock: "None", color: "text-white" },
    medium: { apr: 0.15, label: "Medium", lock: "90 Days", color: "text-velirion-surge" },
    long: { apr: 0.20, label: "Long-Term", lock: "180 Days", color: "text-velirion-growth" },
    elite: { apr: 0.25, label: "Elite", lock: "365 Days", color: "text-velirion-dawn" },
  };

  const currentTier = tiers[selectedTier as keyof typeof tiers];
  const dailyReward = (stakeAmount * currentTier.apr) / 365;
  const monthlyReward = dailyReward * 30;
  const yearlyReward = stakeAmount * currentTier.apr;

  return (
    <section id="staking" className="py-32 bg-velirion-void relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-7xl opacity-10 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-velirion-growth/20 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-white mb-6">
            Put Your Tokens to Work. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-velirion-growth to-velirion-surge">
              Earn Every Single Day.
            </span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Choose your risk-reward profile. From zero-commitment flexible staking to 
            elite 25% APR tiers—your capital, your timeline.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Column: Tiers */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(tiers).map(([key, tier]) => (
                <div 
                  key={key}
                  className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    selectedTier === key 
                      ? "bg-white/10 border-velirion-surge/50 shadow-lg shadow-velirion-surge/10" 
                      : "bg-white/5 border-white/10 hover:bg-white/10"
                  }`}
                  onClick={() => setSelectedTier(key)}
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className={`font-semibold text-lg ${tier.color}`}>{tier.label}</span>
                    {key === "elite" && (
                      <span className="px-2 py-1 rounded text-xs bg-velirion-dawn/20 text-velirion-dawn font-semibold border border-velirion-dawn/30">
                        Best Value
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl font-semibold text-white">{(tier.apr * 100).toFixed(0)}%</span>
                    <span className="text-sm text-white/60">APR</span>
                  </div>
                  <div className="flex items-center text-sm text-white/40">
                    <Lock className="w-3 h-3 mr-2" />
                    Lock Period: <span className="text-white ml-1">{tier.lock}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-2xl bg-velirion-growth/10 border border-velirion-growth/20 mt-8">
              <div className="flex items-start gap-3">
                <TrendingUp className="w-6 h-6 text-velirion-growth shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-white mb-1">Auto-Compound Enabled</h4>
                  <p className="text-sm text-white/70">
                    Turn on auto-reinvest to maximize returns. Elite stakers who compound 
                    daily can achieve effective APYs above 28%.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Calculator */}
          <div className="lg:col-span-5">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
              <div className="flex items-center gap-2 mb-8">
                <Calculator className="w-5 h-5 text-velirion-surge" />
                <h3 className="text-xl font-semibold text-white">Earnings Calculator</h3>
              </div>

              <div className="space-y-8">
                <div>
                  <div className="flex justify-between mb-4">
                    <span className="text-sm text-white/70">Stake Amount</span>
                    <span className="text-lg font-semibold text-white">{stakeAmount.toLocaleString()} VLR</span>
                  </div>
                  <Slider
                    value={[stakeAmount]}
                    min={1000}
                    max={100000}
                    step={1000}
                    onValueChange={(value: number[]) => setStakeAmount(value[0])}
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-white/40 mt-2">
                    <span>1,000 VLR</span>
                    <span>100,000 VLR</span>
                  </div>
                </div>

                <div className="space-y-4 pt-6 border-t border-white/10">
                  <div className="flex justify-between items-center p-4 rounded-xl bg-white/5">
                    <span className="text-sm text-white/70">Daily Rewards</span>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-white">{dailyReward.toFixed(1)} VLR</p>
                      <p className="text-xs text-white/40">${(dailyReward * 0.08).toFixed(2)}</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 rounded-xl bg-white/5">
                    <span className="text-sm text-white/70">Monthly Rewards</span>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-white">{monthlyReward.toFixed(0)} VLR</p>
                      <p className="text-xs text-white/40">${(monthlyReward * 0.08).toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center p-4 rounded-xl bg-gradient-to-r from-velirion-growth/20 to-velirion-surge/20 border border-velirion-growth/30">
                    <span className="text-sm text-white/90 font-semibold">Yearly Rewards</span>
                    <div className="text-right">
                      <p className="text-2xl font-semibold text-velirion-growth">{yearlyReward.toLocaleString()} VLR</p>
                      <p className="text-xs text-white/60">${(yearlyReward * 0.08).toFixed(2)}</p>
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-velirion-growth hover:bg-velirion-growth/90 text-velirion-void font-semibold h-12">
                  Start Staking
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
