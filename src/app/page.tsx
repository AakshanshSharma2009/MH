"use client";

import { useState } from "react";
import Link from "next/link";
import { StatCard } from "@/components/ui/StatCard";
import { CampaignGrid } from "@/components/campaigns/CampaignGrid";
import { DonateModal } from "@/components/campaigns/DonateModal";
import { RewardShowcase } from "@/components/rewards/RewardShowcase";
import { useCampaigns } from "@/hooks/useCampaigns";
import { Campaign } from "@/types/campaign";

export default function HomePage() {
  const { campaigns } = useCampaigns();
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);

  const featured = campaigns.slice(0, 3);
  const totalRaised = campaigns.reduce((s, c) => s + c.raised, 0);
  const totalDonors = campaigns.reduce((s, c) => s + c.donors, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col gap-12">

      {/* ── Hero ── */}
      <section className="flex flex-col items-center text-center gap-6 pt-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Live on Base Sepolia · Powered by UGF
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight">
          Donate to Good Causes.{" "}
          <span className="bg-gradient-to-r from-violet-400 to-emerald-400 bg-clip-text text-transparent animate-gradient-x">
            Zero Gas Needed.
          </span>
        </h1>

        <p className="max-w-xl text-slate-400 text-base sm:text-lg leading-relaxed">
          GiveChain uses the Universal Gas Framework so you pay entirely in{" "}
          <span className="text-violet-300 font-medium">Mock USD</span> — no ETH required. Donate and earn NFT badges as proof of your impact.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <Link
            href="/campaigns"
            className="rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-500 px-8 py-4 text-base font-bold text-white transition-all hover:from-violet-500 hover:to-indigo-400 hover:shadow-[0_4px_24px_rgba(139,92,246,0.5)] active:scale-95"
          >
            Browse Campaigns →
          </Link>
          <a
            href="https://universalgasframework.com"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-white/10 bg-slate-800/40 px-8 py-4 text-base font-medium text-slate-300 transition-all hover:border-white/20 hover:text-white"
          >
            What is UGF?
          </a>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard label="Total Raised"    value={`$${(totalRaised / 1000).toFixed(0)}k`}  icon="💰" accent="from-violet-500/20 to-indigo-500/20" />
        <StatCard label="Total Donors"    value={totalDonors.toLocaleString()}             icon="👥" accent="from-emerald-500/20 to-teal-500/20" />
        <StatCard label="Active Causes"   value={campaigns.length.toString()}              icon="🌍" accent="from-blue-500/20 to-cyan-500/20" />
        <StatCard label="Gas Cost to You" value="$0"                                       icon="⚡" accent="from-amber-500/20 to-orange-500/20" />
      </section>

      {/* ── How it works ── */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6 text-center">How GiveChain Works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { step: "01", icon: "🔗", title: "Connect Wallet",     desc: "Link MetaMask or any EVM wallet. No ETH balance needed for gas." },
            { step: "02", icon: "💸", title: "Pay in Mock USD",    desc: "The UGF modal quotes the gas cost and settles in TYI_MOCK_USD." },
            { step: "03", icon: "🏅", title: "Earn NFT Badge",     desc: "Your donation mints a Bronze, Silver, or Gold badge on-chain." },
          ].map(({ step, icon, title, desc }) => (
            <div key={step} className="group relative rounded-2xl border border-white/5 bg-slate-900/60 backdrop-blur-xl p-6 flex flex-col gap-3 overflow-hidden transition-all duration-500 hover:border-violet-500/40 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(139,92,246,0.2)]">
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600/0 to-indigo-600/0 group-hover:from-violet-600/10 group-hover:to-indigo-600/10 transition-colors duration-500" />
              
              <div className="relative z-10 flex items-center gap-3 mb-1">
                <span className="text-3xl filter drop-shadow-md group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">{icon}</span>
                <span className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400 tracking-[0.2em]">STEP {step}</span>
              </div>
              <h3 className="relative z-10 font-bold text-white text-lg group-hover:text-violet-100 transition-colors">{title}</h3>
              <p className="relative z-10 text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured campaigns ── */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-bold text-white">Featured Campaigns</h2>
          <Link href="/campaigns" className="text-sm text-violet-400 hover:text-violet-300 transition-colors">
            View all →
          </Link>
        </div>
        <CampaignGrid campaigns={featured} onDonate={setSelectedCampaign} />
      </section>

      {/* ── Reward showcase ── */}
      <RewardShowcase />

      {/* ── Donate modal ── */}
      {selectedCampaign && (
        <DonateModal campaign={selectedCampaign} onClose={() => setSelectedCampaign(null)} />
      )}
    </div>
  );
}
