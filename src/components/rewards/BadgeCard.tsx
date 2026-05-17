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
        "relative flex flex-col items-center rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-sm overflow-hidden text-center",
        size === "sm" ? "p-3 gap-1.5 min-w-[100px]" : "p-5 gap-3 min-w-[140px]"
      )}
    >
      {/* Glow ring */}
      <div className={cn("absolute inset-0 opacity-20 bg-gradient-to-br rounded-2xl", BADGE_COLORS[tier])} />

      <div
        className={cn(
          "relative flex items-center justify-center rounded-full bg-gradient-to-br border border-white/10",
          BADGE_COLORS[tier],
          size === "sm" ? "h-12 w-12 text-2xl" : "h-16 w-16 text-3xl"
        )}
      >
        {BADGE_ICONS[tier]}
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
