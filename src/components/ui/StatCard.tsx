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
    <div className={cn("group relative rounded-2xl border border-white/5 bg-slate-900/50 backdrop-blur-md p-5 overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(139,92,246,0.2)] hover:border-white/20", className)}>
      {/* Animated gradient background */}
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-30 group-hover:opacity-60 transition-opacity duration-500", accent)} />
      {/* Glow orb */}
      <div className={cn("absolute -top-10 -right-10 w-32 h-32 blur-3xl opacity-20 group-hover:opacity-50 transition-opacity duration-500 bg-gradient-to-br rounded-full pointer-events-none", accent)} />
      
      <div className="relative z-10 flex flex-col gap-1.5">
        <div className="flex items-center gap-3">
          <span className="text-3xl filter drop-shadow-md group-hover:scale-110 transition-transform duration-300">{icon}</span>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest group-hover:text-slate-300 transition-colors">{label}</span>
        </div>
        <span className="text-2xl font-extrabold text-white mt-1 group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 group-hover:bg-clip-text group-hover:text-transparent transition-all">{value}</span>
      </div>
    </div>
  );
}
