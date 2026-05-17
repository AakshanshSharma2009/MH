export type BadgeTier = "bronze" | "silver" | "gold";

export interface DonorBadge {
  tokenId: number;
  tier: BadgeTier;
  campaignId: number;
  campaignTitle: string;
  mintedAt: number;
  txHash: string;
}

export const BADGE_THRESHOLDS: Record<BadgeTier, number> = {
  bronze: 10,
  silver: 50,
  gold: 100,
};

export const BADGE_COLORS: Record<BadgeTier, string> = {
  bronze: "from-amber-700 to-amber-500",
  silver: "from-slate-400 to-slate-200",
  gold: "from-yellow-500 to-amber-300",
};
