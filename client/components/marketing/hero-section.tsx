"use client";

import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThreeJsBackground } from "./three-js-background";
import { Shield, Lock, Users, TrendingUp, ArrowRight, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Three.js Animated Background */}
      <Suspense fallback={<div className="absolute inset-0 bg-velirion-void" />}>
        <ThreeJsBackground />
      </Suspense>

      {/* Gradient Overlays for Depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-velirion-void via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-velirion-dawn/10 via-transparent to-velirion-void/80 pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 pt-32 pb-20">
        <div className="text-center max-w-5xl mx-auto">
          
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-velirion-surge opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-velirion-surge"></span>
            </span>
            <span className="text-xs font-medium text-white/80 tracking-wide uppercase">Phase 3 Presale Live</span>
          </div>

          {/* Main Headlines */}
          <div className="mb-8 relative">
            <h1 className="font-heading font-semibold text-5xl sm:text-6xl lg:text-7xl leading-tight tracking-tight text-white mb-6">
              <span className="block mb-2 drop-shadow-lg">Earn by</span>
              <span className="block bg-gradient-to-r from-velirion-dawn via-velirion-surge to-velirion-growth bg-clip-text text-transparent mb-2 animate-gradient-x pb-2">
                Participating,
              </span>
              <span className="block drop-shadow-lg">Not Just Holding.</span>
            </h1>
          </div>

          {/* Subheadline */}
          <div className="max-w-3xl mx-auto mb-12">
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed mb-8 font-light">
              Multi-chain token ecosystem with progressive staking, viral referrals, 
              and community governance. Built for real utility on{" "}
              <span className="text-velirion-surge font-medium">Ethereum</span> &{" "}
              <span className="text-velirion-growth font-medium">Solana</span>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-16">
              <Link href="/join">
                <Button 
                  className="relative overflow-hidden bg-white text-velirion-void hover:bg-gray-100 font-semibold px-8 py-6 text-lg rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300 group border-0"
                >
                  <span className="relative z-10 flex items-center">
                    Enter Ecosystem
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-shimmer" />
                </Button>
              </Link>
              
              <Link href="#presale">
                <Button 
                  variant="outline" 
                  className="border-white/20 bg-white/5 backdrop-blur-md hover:bg-white/10 text-white hover:border-velirion-surge/50 font-medium px-8 py-6 text-lg rounded-full transition-all duration-300"
                >
                  View Phase 3 Presale
                  <ExternalLink className="ml-2 w-4 h-4 opacity-70" />
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 max-w-4xl mx-auto mb-24">
              <div className="flex items-center gap-2 text-sm text-white/60 bg-black/20 px-4 py-2 rounded-full border border-white/5 backdrop-blur-sm">
                <Shield className="w-4 h-4 text-velirion-surge" />
                <span>Audited by CertiK</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/60 bg-black/20 px-4 py-2 rounded-full border border-white/5 backdrop-blur-sm">
                <Lock className="w-4 h-4 text-velirion-growth" />
                <span>$2.3M Secured</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/60 bg-black/20 px-4 py-2 rounded-full border border-white/5 backdrop-blur-sm">
                <Users className="w-4 h-4 text-velirion-dawn" />
                <span>12K+ Holders</span>
              </div>
            </div>
          </div>

          {/* Reference Design Feature Cards (Bento Grid) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto w-full perspective-1000">
            
            {/* Card 1: Floating Tags (Left) */}
            <div className="group relative h-72 bg-velirion-void/40 backdrop-blur-xl border border-white/10 rounded-[2rem] overflow-hidden p-8 hover:border-velirion-surge/40 transition-all duration-500 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-velirion-dawn/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-velirion-dawn/20 rounded-full blur-3xl group-hover:bg-velirion-dawn/30 transition-all duration-500" />
              
              <div className="relative z-10 h-full flex flex-col justify-between">
                <h3 className="text-lg font-medium text-white/90">Core Features</h3>
                <div className="flex flex-wrap gap-3 content-center justify-center h-full py-4">
                  {['#Staking', '#DAO', '#MultiChain', '#Yield', '#Web3'].map((tag, i) => (
                    <span 
                      key={i} 
                      className="px-4 py-2 bg-white/5 rounded-full text-xs font-medium text-white border border-white/10 backdrop-blur-md shadow-lg transform transition-all duration-300 hover:scale-110 hover:bg-white/10 hover:border-velirion-surge/50 hover:text-velirion-surge cursor-default"
                      style={{ transitionDelay: `${i * 50}ms` }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Card 2: Network/Interaction (Middle) */}
            <div className="group relative h-72 bg-velirion-void/40 backdrop-blur-xl border border-white/10 rounded-[2rem] overflow-hidden p-8 hover:border-velirion-surge/40 transition-all duration-500 hover:shadow-[0_0_30px_rgba(56,189,248,0.15)] hover:-translate-y-1 flex flex-col items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-velirion-surge/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5" />
              
              <div className="relative z-10 w-full max-w-xs space-y-8">
                <div className="flex justify-center gap-8">
                  <div className="group/icon w-20 h-20 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center border border-white/20 shadow-xl shadow-black/20 transition-all duration-300 hover:scale-110 hover:border-velirion-surge/50">
                    <span className="text-3xl text-white group-hover/icon:text-velirion-surge transition-colors">Ξ</span>
                  </div>
                  <div className="group/icon w-20 h-20 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center border border-white/20 shadow-xl shadow-black/20 transition-all duration-300 hover:scale-110 hover:border-velirion-growth/50">
                    <span className="text-3xl text-white group-hover/icon:text-velirion-growth transition-colors">◎</span>
                  </div>
                </div>
                <div className="bg-black/40 rounded-full p-1.5 flex justify-between items-center w-full border border-white/10 backdrop-blur-md">
                  <span className="flex-1 text-center text-xs font-medium text-white/60 hover:text-white cursor-pointer transition-colors py-1">Invest</span>
                  <span className="flex-1 text-center py-2 bg-velirion-surge/20 rounded-full text-xs font-semibold text-velirion-surge border border-velirion-surge/30 shadow-[0_0_15px_rgba(60,213,240,0.3)]">Staking</span>
                  <span className="flex-1 text-center text-xs font-medium text-white/60 hover:text-white cursor-pointer transition-colors py-1">Vote</span>
                </div>
              </div>
            </div>

            {/* Card 3: Stats/Chart (Right) */}
            <div className="group relative h-72 bg-velirion-void/40 backdrop-blur-xl border border-white/10 rounded-[2rem] overflow-hidden p-8 hover:border-velirion-surge/40 transition-all duration-500 hover:shadow-[0_0_30px_rgba(74,222,128,0.15)] hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-velirion-growth/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <div className="text-sm font-medium text-white/60 mb-1">Current APY</div>
                    <div className="text-3xl font-semibold text-white flex items-center gap-3">
                      25%
                      <span className="text-xs px-2 py-1 bg-velirion-growth/20 text-velirion-growth rounded-full border border-velirion-growth/20">+2.4%</span>
                    </div>
                  </div>
                  <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-velirion-growth/50 transition-colors">
                    <TrendingUp className="w-5 h-5 text-velirion-growth" />
                  </div>
                </div>
                
                {/* Interactive Chart Line */}
                <div className="flex-1 flex items-end pb-2">
                  <div className="w-full h-32 flex items-end gap-1.5">
                    {[30, 45, 35, 55, 45, 60, 50, 70, 65, 80, 75, 100].map((h, i) => (
                      <div 
                        key={i} 
                        className="flex-1 bg-gradient-to-t from-velirion-growth/20 to-velirion-growth rounded-t-sm transition-all duration-500 group-hover:opacity-100 opacity-60 hover:!opacity-100 hover:!from-velirion-growth/40"
                        style={{ 
                          height: `${h}%`,
                          transitionDelay: `${i * 30}ms` 
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
