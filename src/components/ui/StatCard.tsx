"use client";

import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  icon: string;
  accent?: string;
  className?: string;
}

export function StatCard({ label, value, icon, accent = "from-violet-500/20 to-indigo-500/20", className }: StatCardProps) {
  return (
    <div className={cn("relative rounded-2xl border border-white/10 bg-slate-800/40 backdrop-blur-sm p-4 overflow-hidden", className)}>
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-60 rounded-2xl", accent)} />
      <div className="relative z-10 flex flex-col gap-1">
        <span className="text-2xl">{icon}</span>
        <span className="text-xl font-bold text-white">{value}</span>
        <span className="text-xs text-slate-400 uppercase tracking-wide">{label}</span>
      </div>
    </div>
  );
}
