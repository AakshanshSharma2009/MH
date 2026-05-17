"use client";

import { BadgeCard } from "./BadgeCard";
import { BadgeTier } from "@/types/reward";

const DEMO_BADGES: { tier: BadgeTier; title: string }[] = [
  { tier: "gold",   title: "Reforest the Amazon" },
  { tier: "silver", title: "Education for Uganda" },
  { tier: "bronze", title: "Clean Water Initiative" },
];

export function RewardShowcase() {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-white">Your NFT Badges</h2>
        <span className="text-xs text-slate-500">{DEMO_BADGES.length} earned</span>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
        {DEMO_BADGES.map((b, i) => (
          <BadgeCard key={i} tier={b.tier} campaignTitle={b.title} mintedAt={Date.now()} size="sm" />
        ))}
        {/* Placeholder slot */}
        <div className="min-w-[100px] rounded-2xl border border-dashed border-white/10 flex items-center justify-center p-3 text-slate-600 text-xs text-center">
          Donate<br />to earn
        </div>
      </div>
    </section>
  );
}
