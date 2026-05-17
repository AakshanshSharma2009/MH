"use client";

import { cn, calcProgress } from "@/lib/utils";

interface ProgressBarProps {
  raised: number;
  goal: number;
  className?: string;
}

export function ProgressBar({ raised, goal, className }: ProgressBarProps) {
  const pct = calcProgress(raised, goal);
  return (
    <div className={cn("w-full", className)}>
      <div className="flex justify-between text-xs text-slate-400 mb-1.5">
        <span>{pct}% funded</span>
        <span>{goal.toLocaleString()} USDC goal</span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-700/60 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-emerald-400 transition-all duration-700 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
