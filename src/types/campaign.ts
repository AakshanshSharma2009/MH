export type CampaignCategory = "Environment" | "Education" | "Humanitarian" | "Health";

export interface Campaign {
  id: number;
  title: string;
  description: string;
  category: CampaignCategory;
  goal: number;
  raised: number;
  donors: number;
  emoji: string;
  color: string;
  endDate: string;
}

export interface Donation {
  campaignId: number;
  donor: string;
  amount: string;
  txHash: string;
  timestamp: number;
}
