"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 mt-16">
      <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-lg">🌍</span>
          <span className="font-bold text-white text-sm">
            Give<span className="text-violet-400">Chain</span>
          </span>
          <span className="text-slate-600 text-sm ml-2">·</span>
          <span className="text-slate-500 text-xs">Powered by Universal Gas Framework</span>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-500">
          <Link href="/campaigns" className="hover:text-slate-300 transition-colors">Campaigns</Link>
          <Link href="/leaderboard" className="hover:text-slate-300 transition-colors">Leaderboard</Link>
          <a href="https://universalgasframework.com" target="_blank" rel="noreferrer" className="hover:text-violet-400 transition-colors">
            UGF Docs ↗
          </a>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-600">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Base Sepolia Testnet</span>
        </div>
      </div>
    </footer>
  );
}
