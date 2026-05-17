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
    <div className="group relative flex flex-col rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-md overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-violet-500/50 hover:shadow-[0_12px_40px_rgba(139,92,246,0.25)] hover:bg-slate-800/80">
      {/* Header gradient band with animated scale */}
      <div className={cn("relative h-32 flex items-center justify-center overflow-hidden")}>
        <div className={cn("absolute inset-0 bg-gradient-to-br transition-transform duration-700 group-hover:scale-110 opacity-90", color)} />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
        <span className="relative z-10 text-6xl drop-shadow-xl group-hover:scale-110 transition-transform duration-500">{emoji}</span>
        <span className="absolute top-3 right-3 z-10 rounded-full bg-black/40 border border-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-md shadow-lg group-hover:bg-black/60 transition-colors">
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
