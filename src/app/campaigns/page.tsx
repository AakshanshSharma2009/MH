"use client";

import { useState } from "react";
import { CampaignGrid } from "@/components/campaigns/CampaignGrid";
import { DonateModal } from "@/components/campaigns/DonateModal";
import { useCampaigns } from "@/hooks/useCampaigns";
import { Campaign, CampaignCategory } from "@/types/campaign";
import type { Metadata } from "next";

const CATEGORIES: (CampaignCategory | "All")[] = ["All", "Environment", "Education", "Humanitarian", "Health"];

export default function CampaignsPage() {
  const { campaigns } = useCampaigns();
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [activeCategory, setActiveCategory] = useState<CampaignCategory | "All">("All");

  const filtered = activeCategory === "All"
    ? campaigns
    : campaigns.filter((c) => c.category === activeCategory);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col gap-8">

      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">All Campaigns</h1>
        <p className="text-slate-400 text-sm">
          Pay zero gas — every donation settles in Mock USD via the Universal Gas Framework.
        </p>
      </div>

      {/* Category filter pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-hide">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium border transition-all ${
              activeCategory === cat
                ? "bg-violet-500/20 border-violet-400 text-violet-200"
                : "bg-slate-800/60 border-white/10 text-slate-400 hover:border-white/20 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Count */}
      <p className="text-xs text-slate-500">{filtered.length} campaign{filtered.length !== 1 ? "s" : ""} found</p>

      {/* Grid */}
      <CampaignGrid campaigns={filtered} onDonate={setSelectedCampaign} />

      {/* Modal */}
      {selectedCampaign && (
        <DonateModal campaign={selectedCampaign} onClose={() => setSelectedCampaign(null)} />
      )}
    </div>
  );
}
