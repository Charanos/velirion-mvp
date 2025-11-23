"use client";

import { motion } from "framer-motion";
import { Vote, Shield, Users, ExternalLink, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export function DAOSection() {
  const phases = [
    {
      title: "Phase 1: Multisig Foundation",
      status: "current",
      description: "5-of-7 multisig wallet configuration. Signers include core team and community representatives.",
      features: ["5/7 Approval Required", "Community Elected Signers", "Public Transaction Log"]
    },
    {
      title: "Phase 2: Token Voting",
      status: "upcoming",
      description: "Proposals submitted by holders with 10k+ VLR. 7-day voting period with 60% quorum.",
      features: ["Holder Proposals", "Snapshot Voting", "Q2 2025 Deployment"]
    },
    {
      title: "Phase 3: Full DAO",
      status: "upcoming",
      description: "On-chain execution through Governor contract with 48-hour timelock for security.",
      features: ["On-Chain Execution", "Timelock Delay", "Autonomous Governance"]
    }
  ];

  const proposals = [
    {
      id: 12,
      title: "Treasury Token Burn (500k VLR)",
      status: "Active",
      ends: "2 days",
      votes: { yes: 78, no: 22 },
      myVote: null
    },
    {
      id: 11,
      title: "Solana Integration Funding",
      status: "Passed",
      ends: "Ended",
      votes: { yes: 84, no: 16 },
      myVote: "Yes"
    }
  ];

  return (
    <section id="dao" className="py-32 bg-velirion-void relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-white mb-6">
            Community-Controlled Treasury. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-velirion-dawn to-velirion-surge">
              Decentralized Power.
            </span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Velirion operates through a progressive governance model combining 
            multisig security with community voting. You vote, we execute.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Governance Evolution */}
          <div className="lg:col-span-7 space-y-8">
            <div className="relative pl-8 border-l border-white/10 space-y-12">
              {phases.map((phase, index) => (
                <div key={index} className="relative">
                  {/* Timeline Dot */}
                  <div className={`absolute -left-[39px] top-0 w-5 h-5 rounded-full border-4 border-velirion-void ${
                    phase.status === "current" ? "bg-velirion-surge animate-pulse" : "bg-white/20"
                  }`} />
                  
                  <div className={`p-6 rounded-2xl border ${
                    phase.status === "current" 
                      ? "bg-white/5 border-velirion-surge/30" 
                      : "bg-transparent border-white/5 opacity-60"
                  }`}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className={`text-xl font-semibold ${phase.status === "current" ? "text-white" : "text-white/70"}`}>
                        {phase.title}
                      </h3>
                      {phase.status === "current" && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-velirion-surge/20 text-velirion-surge border border-velirion-surge/30">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-white/70 mb-4">{phase.description}</p>
                    <div className="flex flex-wrap gap-3">
                      {phase.features.map((feature, i) => (
                        <div key={i} className="flex items-center text-xs text-white/50 bg-white/5 px-2 py-1 rounded">
                          <Check className="w-3 h-3 mr-1 text-velirion-surge" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Active Proposals & Multisig */}
          <div className="lg:col-span-5 space-y-8">
            {/* Proposals Feed */}
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Vote className="w-5 h-5 text-velirion-dawn" />
                  <h3 className="text-lg font-semibold text-white">Governance Feed</h3>
                </div>
                <Button variant="ghost" size="sm" className="text-velirion-dawn hover:text-velirion-dawn/80">
                  View All
                </Button>
              </div>

              <div className="space-y-4">
                {proposals.map((prop) => (
                  <div key={prop.id} className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className="text-xs text-white/40 mb-1 block">Proposal #{prop.id}</span>
                        <h4 className="font-semibold text-white text-sm">{prop.title}</h4>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full border ${
                        prop.status === "Active" 
                          ? "bg-velirion-surge/10 text-velirion-surge border-velirion-surge/20" 
                          : "bg-velirion-growth/10 text-velirion-growth border-velirion-growth/20"
                      }`}>
                        {prop.status}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-white/60">
                        <span>Yes ({prop.votes.yes}%)</span>
                        <span>No ({prop.votes.no}%)</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden flex">
                        <div style={{ width: `${prop.votes.yes}%` }} className="bg-velirion-growth" />
                        <div style={{ width: `${prop.votes.no}%` }} className="bg-velirion-dawn" />
                      </div>
                    </div>

                    {prop.status === "Active" && (
                      <Button size="sm" className="w-full mt-4 bg-white/10 hover:bg-white/20 text-white h-8 text-xs">
                        Cast Vote
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Multisig Info */}
            <div className="p-6 rounded-3xl bg-velirion-dawn/5 border border-velirion-dawn/20">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-5 h-5 text-velirion-dawn" />
                <h3 className="text-lg font-semibold text-white">Treasury Security</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 rounded-xl bg-black/20">
                  <span className="text-sm text-white/60">Holdings</span>
                  <span className="text-white font-semibold font-mono">$2,340,128</span>
                </div>
                
                <div className="space-y-2">
                  <p className="text-xs text-white/40 uppercase tracking-wider">Signers (5/7 Required)</p>
                  <div className="flex -space-x-2">
                    {[1,2,3,4,5,6,7].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-velirion-void border-2 border-velirion-dawn/30 flex items-center justify-center text-[10px] text-white/60" title={`Signer ${i}`}>
                        0x..
                      </div>
                    ))}
                  </div>
                </div>

                <Button variant="link" className="text-velirion-dawn p-0 h-auto text-xs w-full justify-start">
                  View Gnosis Safe <ExternalLink className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
