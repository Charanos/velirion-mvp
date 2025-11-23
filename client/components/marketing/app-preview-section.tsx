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
      component: <DashboardMockup />
    },
    {
      id: "presale",
      label: "Presale",
      icon: Coins,
      title: "Seamless Token Acquisition",
      description: "Purchase VLR tokens using ETH, USDT, or USDC with transaction completion in under 30 seconds. Track phase progress live.",
      component: <PresaleMockup />
    },
    {
      id: "staking",
      label: "Staking",
      icon: Wallet,
      title: "High-Yield Staking Pools",
      description: "Select your preferred staking tier, deposit tokens, and track daily reward accumulation with one-click compound options.",
      component: <StakingMockup />
    },
    {
      id: "referral",
      label: "Referral",
      icon: Users,
      title: "Network Management",
      description: "Generate unique referral links, monitor network growth across 3 tiers, and view real-time commission earnings.",
      component: <ReferralMockup />
    },
    {
      id: "governance",
      label: "Governance",
      icon: Vote,
      title: "DAO Voting Portal",
      description: "Review active proposals, cast your on-chain votes, and track governance participation history directly from the app.",
      component: <GovernanceMockup />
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
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-white mb-6">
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
                  <span className={`block font-semibold ${activeTab === index ? "text-white" : "text-white/80"}`}>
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
            <div className="relative aspect-[16/10] rounded-3xl bg-velirion-void border border-white/10 backdrop-blur-xl overflow-hidden shadow-2xl shadow-black/50 group">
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
                  <div className="h-12 bg-black/40 border-b border-white/5 flex items-center px-4 gap-2 shrink-0">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/50" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                      <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    </div>
                    <div className="ml-4 flex-grow max-w-md h-6 rounded-md bg-white/5 flex items-center px-3 text-xs text-white/30 font-mono">
                      app.velirion.com/{features[activeTab].id}
                    </div>
                  </div>

                  {/* Mockup Component */}
                  <div className="flex-grow overflow-hidden relative bg-gradient-to-br from-velirion-void to-black p-6">
                    {features[activeTab].component}
                    
                    {/* Content Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 via-black/60 to-transparent pointer-events-none z-20">
                      <h3 className="text-2xl font-semibold text-white mb-2">{features[activeTab].title}</h3>
                      <p className="text-white/70">{features[activeTab].description}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Arrows */}
              <div className="absolute bottom-8 right-8 flex gap-2 z-30">
                <Button 
                  size="icon" 
                  variant="outline" 
                  onClick={prevTab}
                  className="rounded-full border-white/20 hover:bg-white/20 text-white bg-black/40 backdrop-blur-md"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button 
                  size="icon" 
                  variant="outline" 
                  onClick={nextTab}
                  className="rounded-full border-white/20 hover:bg-white/20 text-white bg-black/40 backdrop-blur-md"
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

// Mockup Components
function DashboardMockup() {
  return (
    <div className="grid grid-cols-3 gap-4 h-full w-full opacity-80">
      <div className="col-span-2 space-y-4">
        {/* Portfolio Chart */}
        <div className="h-48 rounded-xl bg-white/5 border border-white/5 p-4 relative overflow-hidden">
          <div className="flex justify-between mb-4">
            <div className="w-32 h-6 rounded bg-white/10" />
            <div className="w-16 h-6 rounded bg-velirion-surge/20" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-velirion-surge/10 to-transparent" />
          <svg className="absolute bottom-0 left-0 right-0 w-full h-24" viewBox="0 0 100 20" preserveAspectRatio="none">
             <path d="M0,20 L0,10 Q25,18 50,5 T100,0 L100,20 Z" fill="url(#surgeGradient)" className="opacity-30" />
             <path d="M0,10 Q25,18 50,5 T100,0" fill="none" stroke="var(--velirion-surge)" strokeWidth="0.5" />
             <defs>
               <linearGradient id="surgeGradient" x1="0" y1="0" x2="0" y2="1">
                 <stop offset="0%" stopColor="var(--velirion-surge)" />
                 <stop offset="100%" stopColor="transparent" />
               </linearGradient>
             </defs>
          </svg>
        </div>
        {/* Recent Activity Row */}
        <div className="h-16 rounded-xl bg-white/5 border border-white/5 flex items-center px-4 gap-4">
           <div className="w-8 h-8 rounded-full bg-velirion-dawn/20" />
           <div className="w-32 h-4 rounded bg-white/10" />
           <div className="ml-auto w-16 h-4 rounded bg-velirion-growth/20" />
        </div>
        <div className="h-16 rounded-xl bg-white/5 border border-white/5 flex items-center px-4 gap-4">
           <div className="w-8 h-8 rounded-full bg-velirion-surge/20" />
           <div className="w-24 h-4 rounded bg-white/10" />
           <div className="ml-auto w-20 h-4 rounded bg-white/5" />
        </div>
      </div>
      <div className="col-span-1 space-y-4">
         <div className="h-24 rounded-xl bg-gradient-to-br from-velirion-dawn/20 to-transparent border border-velirion-dawn/20 p-4">
            <div className="w-8 h-8 rounded-full bg-velirion-dawn/20 mb-2" />
            <div className="w-16 h-4 rounded bg-white/20" />
         </div>
         <div className="h-24 rounded-xl bg-white/5 border border-white/5 p-4">
             <div className="w-8 h-8 rounded-full bg-white/10 mb-2" />
             <div className="w-20 h-4 rounded bg-white/10" />
         </div>
         <div className="h-full rounded-xl bg-white/5 border border-white/5" />
      </div>
    </div>
  );
}

function PresaleMockup() {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full opacity-80 p-8">
       <div className="w-full max-w-sm p-6 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex justify-between items-center mb-8">
             <div className="w-24 h-6 rounded bg-white/10" />
             <div className="w-16 h-6 rounded-full bg-velirion-surge/20" />
          </div>
          <div className="flex justify-center py-6">
             <div className="w-32 h-32 rounded-full border-8 border-white/5 border-t-velirion-surge flex items-center justify-center">
                <div className="w-20 h-8 rounded bg-white/20" />
             </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-6">
             <div className="h-10 rounded-lg bg-velirion-dawn/20" />
             <div className="h-10 rounded-lg bg-white/5" />
          </div>
          <div className="mt-4 h-12 rounded-xl bg-velirion-surge w-full opacity-80" />
       </div>
    </div>
  );
}

function StakingMockup() {
  return (
    <div className="grid grid-cols-2 gap-4 h-full w-full opacity-80 pt-4">
       <div className="p-4 rounded-xl bg-gradient-to-br from-velirion-growth/10 to-transparent border border-velirion-growth/20">
          <div className="flex justify-between mb-2">
             <div className="w-20 h-4 rounded bg-white/20" />
             <div className="w-12 h-4 rounded bg-velirion-growth/20" />
          </div>
          <div className="w-32 h-8 rounded bg-white/10 my-4" />
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
             <div className="h-full w-2/3 bg-velirion-growth" />
          </div>
       </div>
       <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="w-16 h-4 rounded bg-white/10 mb-2" />
          <div className="w-24 h-8 rounded bg-white/5" />
       </div>
       <div className="col-span-2 p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="flex gap-4 mb-4">
             <div className="w-1/3 h-20 rounded-lg bg-white/5 border border-white/5" />
             <div className="w-1/3 h-20 rounded-lg bg-velirion-dawn/10 border border-velirion-dawn/20" />
             <div className="w-1/3 h-20 rounded-lg bg-white/5 border border-white/5" />
          </div>
       </div>
    </div>
  );
}

function ReferralMockup() {
  return (
     <div className="flex items-center justify-center h-full w-full opacity-80">
        <div className="relative w-64 h-64">
           {/* Center Node */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-velirion-surge/20 border border-velirion-surge flex items-center justify-center z-10">
              <div className="w-8 h-8 rounded-full bg-velirion-surge opacity-50" />
           </div>
           {/* Orbiting Nodes */}
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white/10 border border-white/20" />
           <div className="absolute bottom-0 left-1/4 w-10 h-10 rounded-full bg-white/10 border border-white/20" />
           <div className="absolute bottom-1/4 right-0 w-10 h-10 rounded-full bg-white/10 border border-white/20" />
           
           {/* Connecting Lines */}
           <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
              <line x1="50%" y1="50%" x2="50%" y2="8%" stroke="white" strokeWidth="1" />
              <line x1="50%" y1="50%" x2="25%" y2="90%" stroke="white" strokeWidth="1" />
              <line x1="50%" y1="50%" x2="90%" y2="75%" stroke="white" strokeWidth="1" />
           </svg>
        </div>
     </div>
  );
}

function GovernanceMockup() {
   return (
      <div className="space-y-3 h-full w-full opacity-80 p-4">
         {[1, 2, 3].map((i) => (
            <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-4">
               <div className="w-10 h-10 rounded-lg bg-white/5 flex-shrink-0" />
               <div className="flex-grow space-y-2">
                  <div className="w-3/4 h-3 rounded bg-white/20" />
                  <div className="w-1/2 h-2 rounded bg-white/10" />
               </div>
               <div className={`px-2 py-1 rounded text-[10px] border ${
                  i === 1 ? "bg-velirion-growth/10 border-velirion-growth/20 text-velirion-growth" : "bg-white/5 border-white/10 text-white/40"
               }`}>
                  {i === 1 ? "Passed" : "Active"}
               </div>
            </div>
         ))}
      </div>
   );
}
