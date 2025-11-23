"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock } from "lucide-react";

export function RoadmapSection() {
  const milestones = [
    {
      quarter: "Q4 2025",
      title: "Foundation Deployment",
      status: "completed",
      items: [
        "Smart contract development & audits",
        "Presale Phases 1-3 launched",
        "Community of 8,400+ established",
        "$2.3M treasury secured"
      ]
    },
    {
      quarter: "Q1 2026",
      title: "Active Growth Phase",
      status: "active",
      items: [
        "Presale Phases 4-10 launch",
        "Staking protocol v1 live",
        "Referral system activation",
        "First DAO proposals"
      ]
    },
    {
      quarter: "Q2 2026",
      title: "Cross-Chain Integration",
      status: "upcoming",
      items: [
        "Solana SPL token deployment",
        "Wormhole bridge implementation",
        "Raydium liquidity pool",
        "Gate.io exchange listing"
      ]
    },
    {
      quarter: "Q3 2026",
      title: "Ecosystem Expansion",
      status: "upcoming",
      items: [
        "Full DAO governance launch",
        "NFT utility collection",
        "Fintech partnerships",
        "Mobile app release (iOS/Android)"
      ]
    },
    {
      quarter: "Q4 2026",
      title: "Market Positioning",
      status: "upcoming",
      items: [
        "Binance listing application",
        "L2 deployment (Arbitrum/Base)",
        "Grants program launch ($500K)",
        "100k+ holder milestone"
      ]
    }
  ];

  return (
    <section id="roadmap" className="py-32 bg-velirion-void relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-white mb-6">
            Built Today. Scaling Tomorrow. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-velirion-growth to-velirion-dawn">
              Unstoppable in 2026.
            </span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            A clear path to decentralization and cross-chain utility. Our roadmap 
            is built on deliverable milestones, not empty promises.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[27px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-velirion-growth via-velirion-surge to-transparent opacity-30 md:left-1/2 md:-ml-[1px]" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Icon */}
                <div className="absolute left-0 md:left-1/2 md:-ml-[28px] w-14 h-14 rounded-full bg-velirion-void border-4 border-velirion-void z-10 flex items-center justify-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                    milestone.status === "completed" ? "bg-velirion-growth/20 border-velirion-growth text-velirion-growth" :
                    milestone.status === "active" ? "bg-velirion-surge/20 border-velirion-surge text-velirion-surge shadow-[0_0_15px_rgba(34,211,238,0.5)]" :
                    "bg-white/5 border-white/20 text-white/40"
                  }`}>
                    {milestone.status === "completed" ? <CheckCircle2 className="w-5 h-5" /> :
                     milestone.status === "active" ? <Clock className="w-5 h-5 animate-pulse" /> :
                     <Circle className="w-5 h-5" />}
                  </div>
                </div>

                {/* Content Card */}
                <div className="ml-16 md:ml-0 md:w-1/2">
                  <div className={`p-6 rounded-2xl border ${
                    milestone.status === "active" 
                      ? "bg-white/10 border-velirion-surge/30 backdrop-blur-xl" 
                      : "bg-white/5 border-white/10 hover:bg-white/10 transition-colors"
                  }`}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                        milestone.status === "completed" ? "bg-velirion-growth/20 text-velirion-growth" :
                        milestone.status === "active" ? "bg-velirion-surge/20 text-velirion-surge" :
                        "bg-white/10 text-white/60"
                      }`}>
                        {milestone.quarter}
                      </span>
                      {milestone.status === "active" && (
                        <span className="text-xs font-semibold text-velirion-surge animate-pulse">● In Progress</span>
                      )}
                    </div>
                    
                    <h3 className="text-xl font-semibold text-white mb-4">{milestone.title}</h3>
                    
                    <ul className="space-y-3">
                      {milestone.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-white/70">
                          <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                            milestone.status === "completed" ? "bg-velirion-growth" :
                            milestone.status === "active" ? "bg-velirion-surge" :
                            "bg-white/20"
                          }`} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
