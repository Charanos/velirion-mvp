"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, LayoutDashboard, Coins, Wallet, Vote, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AppPreviewSection() {
  const [activeTab, setActiveTab] = useState(0);

  const features = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      title: "Complete Portfolio Overview",
      description: "Monitor your total holdings, active stakes, referral earnings, and pending rewards through a centralized, real-time dashboard interface.",
      image: "/ref-images/dash-ref-img.png"
    },
    {
      id: "presale",
      label: "Presale",
      icon: Coins,
      title: "Seamless Token Acquisition",
      description: "Purchase VLR tokens using ETH, USDT, or USDC with transaction completion in under 30 seconds. Track phase progress live.",
      image: "/ref-images/general-layout-ref-img.png"
    },
    {
      id: "staking",
      label: "Staking",
      icon: Wallet,
      title: "High-Yield Staking Pools",
      description: "Select your preferred staking tier, deposit tokens, and track daily reward accumulation with one-click compound options.",
      image: "/ref-images/cards-ref-img.png"
    },
    {
      id: "referral",
      label: "Referral",
      icon: Users,
      title: "Network Management",
      description: "Generate unique referral links, monitor network growth across 3 tiers, and view real-time commission earnings.",
      image: "/ref-images/some-features-ref-img.png"
    },
    {
      id: "governance",
      label: "Governance",
      icon: Vote,
      title: "DAO Voting Portal",
      description: "Review active proposals, cast your on-chain votes, and track governance participation history directly from the app.",
      image: "/ref-images/timeline-ref-img.png"
    }
  ];

  const nextTab = () => setActiveTab((prev) => (prev + 1) % features.length);
  const prevTab = () => setActiveTab((prev) => (prev - 1 + features.length) % features.length);

  return (
    <section className="py-32 bg-velirion-void relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-velirion-surge/5 to-transparent pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-6">
            See Inside the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-velirion-surge to-velirion-dawn">
              Ecosystem.
            </span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            A unified interface for all your DeFi activities. Experience institutional-grade 
            tools with consumer-grade usability.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Navigation */}
          <div className="lg:col-span-4 space-y-2">
            {features.map((feature, index) => (
              <button
                key={feature.id}
                onClick={() => setActiveTab(index)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all duration-300 text-left ${
                  activeTab === index 
                    ? "bg-white/10 border border-white/10 shadow-lg" 
                    : "hover:bg-white/5 border border-transparent text-white/60"
                }`}
              >
                <div className={`p-2 rounded-lg ${
                  activeTab === index ? "bg-velirion-surge text-velirion-void" : "bg-white/10 text-white"
                }`}>
                  <feature.icon className="w-5 h-5" />
                </div>
                <div>
                  <span className={`block font-bold ${activeTab === index ? "text-white" : "text-white/80"}`}>
                    {feature.label}
                  </span>
                </div>
                {activeTab === index && (
                  <motion.div layoutId="activeTab" className="ml-auto">
                    <ChevronRight className="w-5 h-5 text-velirion-surge" />
                  </motion.div>
                )}
              </button>
            ))}
          </div>

          {/* Right Column: Preview Area */}
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl overflow-hidden shadow-2xl shadow-black/50 group">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 flex flex-col"
                >
                  {/* Browser Bar */}
                  <div className="h-12 bg-black/20 border-b border-white/5 flex items-center px-4 gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/50" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                      <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    </div>
                    <div className="ml-4 flex-grow max-w-md h-6 rounded-md bg-white/5 flex items-center px-3 text-xs text-white/30 font-mono">
                      app.velirion.com/{features[activeTab].id}
                    </div>
                  </div>

                  {/* Feature Content overlay on image */}
                  <div className="relative flex-grow bg-velirion-void/50">
                    {/* Placeholder for actual screenshot - using div for now */}
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-velirion-void to-velirion-void/80">
                      <div className="text-center p-12">
                        <div className="w-20 h-20 rounded-full bg-velirion-surge/10 flex items-center justify-center mx-auto mb-6 animate-pulse">
                          <LayoutDashboard className="w-10 h-10 text-velirion-surge opacity-50" />
                        </div>
                        <p className="text-white/40 text-sm">High-fidelity interface preview</p>
                      </div>
                    </div>
                    
                    {/* Content Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
                      <h3 className="text-2xl font-bold text-white mb-2">{features[activeTab].title}</h3>
                      <p className="text-white/70">{features[activeTab].description}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Arrows */}
              <div className="absolute bottom-8 right-8 flex gap-2 z-20">
                <Button 
                  size="icon" 
                  variant="outline" 
                  onClick={prevTab}
                  className="rounded-full border-white/20 hover:bg-white/20 text-white bg-black/20 backdrop-blur-sm"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button 
                  size="icon" 
                  variant="outline" 
                  onClick={nextTab}
                  className="rounded-full border-white/20 hover:bg-white/20 text-white bg-black/20 backdrop-blur-sm"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
