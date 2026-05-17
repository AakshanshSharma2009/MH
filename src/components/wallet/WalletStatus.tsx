"use client";

import { useAccount, useBalance } from "wagmi";
import { formatAddress } from "@/lib/utils";

export function WalletStatus() {
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({ address });

  if (!isConnected || !address) return null;

  return (
    <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-800/60 px-3 py-2 text-xs backdrop-blur-sm">
      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
      <div className="flex flex-col">
        <span className="text-slate-200 font-mono font-medium">{formatAddress(address)}</span>
        {balance && (
          <span className="text-slate-400">
            {parseFloat(balance.formatted).toFixed(4)} {balance.symbol}
          </span>
        )}
      </div>
    </div>
  );
}
