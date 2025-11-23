"use client";

import { motion } from "framer-motion";
import { Coins, ArrowRight, Network, Users, Vote } from "lucide-react";

export function EcosystemOverview() {
  const cards = [
    {
      title: "VLR Token",
      subtitle: "Multi-chain utility engine",
      description: "The backbone of the ecosystem. Burned per transaction, used for staking, governance, and rewards.",
      icon: Coins,
      color: "text-velirion-dawn",
      bg: "bg-velirion-dawn/20",
      gradient: "from-velirion-dawn",
      stats: [
        { label: "Supply", value: "100M" },
        { label: "Burn Rate", value: "0.5%" },
      ],
      cta: "Explore Tokenomics",
      span: "col-span-1 md:col-span-2 lg:col-span-2",
    },
    {
      title: "Presale Phase 3",
      subtitle: "$0.08 → $0.09 in 72h",
      description: "Early supporters get the best price. Prices increase by 12.5% in the next phase.",
      icon: ArrowRight,
      color: "text-velirion-surge",
      bg: "bg-velirion-surge/20",
      gradient: "from-velirion-surge",
      stats: [
        { label: "Raised", value: "$847K" },
        { label: "Target", value: "$1M" },
      ],
      cta: "Join Presale",
      span: "col-span-1 md:col-span-2 lg:col-span-2",
      highlight: true,
    },
    {
      title: "Staking",
      subtitle: "Up to 25% APR",
      description: "Lock your tokens to earn daily rewards. Choose from 4 tiers based on your timeline.",
      icon: Coins,
      color: "text-velirion-growth",
      bg: "bg-velirion-growth/20",
      gradient: "from-velirion-growth",
      stats: [
        { label: "Elite Tier", value: "25%" },
        { label: "Flex Tier", value: "8%" },
      ],
      cta: "Start Staking",
      span: "col-span-1 md:col-span-2 lg:col-span-1",
    },
    {
      title: "Referrals",
      subtitle: "Earn 5% + Bonuses",
      description: "Share your link and earn 5% commission. Plus get 10% staking boost.",
      icon: Network,
      color: "text-velirion-surge",
      bg: "bg-velirion-surge/20",
      gradient: "from-velirion-surge",
      stats: [
        { label: "Direct", value: "5%" },
        { label: "Network", value: "2%" },
      ],
      cta: "Get Link",
      span: "col-span-1 md:col-span-2 lg:col-span-1",
    },
    {
      title: "DAO Governance",
      subtitle: "You Vote, We Execute",
      description: "True community ownership. Vote on treasury spending and protocol upgrades.",
      icon: Vote,
      color: "text-velirion-dawn",
      bg: "bg-velirion-dawn/20",
      gradient: "from-velirion-dawn",
      stats: [
        { label: "Treasury", value: "$2.3M" },
        { label: "Proposals", value: "3" },
      ],
      cta: "View Proposals",
      span: "col-span-1 md:col-span-4 lg:col-span-2",
    },
  ];

  return (
    <section id="ecosystem" className="py-32 bg-velirion-void relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl opacity-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-velirion-dawn/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-velirion-surge/30 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-white mb-6">
            One Token. Five Engines. <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-velirion-surge to-velirion-growth">
              Infinite Opportunity.
            </span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Most tokens do nothing. Velirion does everything. From high-yield staking 
            to viral referral rewards, every component feeds the ecosystem value.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${card.span} group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] overflow-hidden`}
            >
              {/* Card Glow */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br ${card.gradient} to-transparent`} />
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-start justify-between mb-6">
                  <div className={`p-3 rounded-xl ${card.bg} ${card.color}`}>
                    <card.icon className="w-6 h-6" />
                  </div>
                  {card.highlight && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-velirion-surge/20 text-velirion-surge border border-velirion-surge/30 animate-pulse">
                      Active Now
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-semibold text-white mb-1">{card.title}</h3>
                <p className={`text-sm font-medium ${card.color} mb-4`}>{card.subtitle}</p>
                <p className="text-white/60 mb-8 flex-grow">{card.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-6 pt-6 border-t border-white/10">
                  {card.stats.map((stat, i) => (
                    <div key={i}>
                      <p className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</p>
                      <p className="text-lg font-semibold text-white">{stat.value}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center text-white/80 group-hover:text-white font-medium transition-colors">
                  {card.cta}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
