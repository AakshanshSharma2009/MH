"use client";

import { BadgeTier, BADGE_COLORS } from "@/types/reward";
import { cn } from "@/lib/utils";

interface BadgeCardProps {
  tier: BadgeTier;
  campaignTitle: string;
  mintedAt?: number;
  size?: "sm" | "md";
}

const BADGE_ICONS: Record<BadgeTier, string> = {
  bronze: "🥉",
  silver: "🥈",
  gold: "🥇",
};

export function BadgeCard({ tier, campaignTitle, mintedAt, size = "md" }: BadgeCardProps) {
  return (
    <div
      className={cn(
        "group relative flex flex-col items-center rounded-2xl border border-white/5 bg-slate-900/50 backdrop-blur-md overflow-hidden text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-white/20",
        size === "sm" ? "p-3 gap-1.5 min-w-[100px]" : "p-5 gap-3 min-w-[140px]"
      )}
    >
      {/* Animated Glow background */}
      <div className={cn("absolute inset-0 opacity-10 group-hover:opacity-30 transition-opacity duration-500 bg-gradient-to-br rounded-2xl", BADGE_COLORS[tier])} />

      <div
        className={cn(
          "relative flex items-center justify-center rounded-full bg-gradient-to-br border border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] transition-all duration-500",
          BADGE_COLORS[tier],
          size === "sm" ? "h-12 w-12 text-2xl" : "h-16 w-16 text-3xl"
        )}
      >
        <span className="filter drop-shadow-md">{BADGE_ICONS[tier]}</span>
      </div>

      <div className="relative z-10">
        <p className={cn("font-bold capitalize", size === "sm" ? "text-xs text-slate-200" : "text-sm text-white")}>
          {tier} Donor
        </p>
        <p className={cn("text-slate-500 leading-tight", size === "sm" ? "text-[10px]" : "text-xs mt-0.5")}>
          {campaignTitle}
        </p>
        {mintedAt && size === "md" && (
          <p className="text-[10px] text-slate-600 mt-1">
            {new Date(mintedAt).toLocaleDateString()}
          </p>
        )}
      </div>
    </div>
  );
}
