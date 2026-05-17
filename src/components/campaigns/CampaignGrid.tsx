"use client";

import { Campaign } from "@/types/campaign";
import { CampaignCard } from "./CampaignCard";

interface CampaignGridProps {
  campaigns: Campaign[];
  onDonate: (campaign: Campaign) => void;
}

export function CampaignGrid({ campaigns, onDonate }: CampaignGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {campaigns.map((campaign) => (
        <CampaignCard key={campaign.id} campaign={campaign} onDonate={onDonate} />
      ))}
    </div>
  );
}
