"use client";

import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Clock, ShieldCheck, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function FinalCTASection() {
  return (
    <section className="py-32 bg-velirion-void relative overflow-hidden">
      {/* Dynamic Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-velirion-dawn/20 via-velirion-void to-velirion-void pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-velirion-surge/10 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Urgency Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-velirion-surge/10 border border-velirion-surge/20 text-velirion-surge font-semibold text-sm mb-8"
          >
            <Clock className="w-4 h-4 animate-pulse" />
            <span>Phase 3 Pricing Ends in 72 Hours</span>
          </motion.div>

          <h2 className="font-display font-semibold text-5xl sm:text-6xl lg:text-7xl text-white mb-8 leading-tight">
            The Best Time Was Phase 1. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-velirion-surge via-velirion-growth to-velirion-dawn">
              The Next Best Time Is Now.
            </span>
          </h2>

          <p className="text-xl text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed">
            Early participants who joined Phase 1 are already up 60%. 
            Don't watch from the sidelines as pricing increases to $0.09 in the next phase.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Link href="/join" className="w-full sm:w-auto">
              <Button 
                size="lg" 
                className="w-full sm:w-auto bg-gradient-to-r from-velirion-dawn to-velirion-surge hover:from-velirion-dawn/90 hover:to-velirion-surge/90 text-white font-semibold px-10 py-6 text-xl rounded-2xl shadow-2xl shadow-velirion-dawn/30 hover:shadow-velirion-dawn/50 transition-all duration-300 group border-0"
              >
                Access Ecosystem
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            
            <Link href="#presale" className="w-full sm:w-auto">
              <Button 
                variant="outline" 
                size="lg"
                className="w-full sm:w-auto border-2 border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 text-white font-semibold px-10 py-6 text-xl rounded-2xl transition-all duration-300 group"
              >
                Join Phase 3 Presale
                <ExternalLink className="ml-3 w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </Link>
          </div>

          {/* Trust Indicators Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { icon: ShieldCheck, label: "Audited Contracts" },
              { icon: Zap, label: "Instant Access" },
              { icon: Globe, label: "No KYC Required" },
              { icon: Clock, label: "24/7 Support" }
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center gap-2 text-white/60">
                <item.icon className="w-5 h-5 text-velirion-surge" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
