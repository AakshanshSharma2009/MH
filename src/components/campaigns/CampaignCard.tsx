"use client";

import { Campaign } from "@/types/campaign";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { formatUSD, cn } from "@/lib/utils";

interface CampaignCardProps {
  campaign: Campaign;
  onDonate: (campaign: Campaign) => void;
}

export function CampaignCard({ campaign, onDonate }: CampaignCardProps) {
  const { title, description, category, goal, raised, donors, emoji, color } = campaign;

  return (
    <div className="group relative flex flex-col rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/30 hover:shadow-[0_8px_32px_rgba(139,92,246,0.15)]">
      {/* Header gradient band */}
      <div className={cn("relative h-28 bg-gradient-to-br flex items-center justify-center", color)}>
        <span className="text-5xl drop-shadow-lg">{emoji}</span>
        <span className="absolute top-3 right-3 rounded-full bg-black/30 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
          {category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col gap-3 p-5 flex-1">
        <h3 className="font-bold text-white text-base leading-snug group-hover:text-violet-200 transition-colors">
          {title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 flex-1">{description}</p>

        <ProgressBar raised={raised} goal={goal} />

        <div className="flex items-center justify-between text-sm">
          <div className="flex flex-col">
            <span className="font-bold text-emerald-400">{formatUSD(raised)}</span>
            <span className="text-xs text-slate-500">of {formatUSD(goal)}</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="font-semibold text-white">{donors.toLocaleString()}</span>
            <span className="text-xs text-slate-500">donors</span>
          </div>
        </div>

        <button
          onClick={() => onDonate(campaign)}
          className="mt-1 w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-500 py-3 text-sm font-semibold text-white transition-all hover:from-violet-500 hover:to-indigo-400 hover:shadow-[0_4px_20px_rgba(139,92,246,0.4)] active:scale-95"
        >
          Donate with Mock USD
        </button>
      </div>
    </div>
  );
}
