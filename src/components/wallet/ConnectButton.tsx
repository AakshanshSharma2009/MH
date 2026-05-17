"use client";

import { useAppKit } from "@reown/appkit/react";
import { useAccount } from "wagmi";
import { formatAddress } from "@/lib/utils";

export function ConnectButton() {
  const { open } = useAppKit();
  const { address, isConnected } = useAccount();

  return (
    <button
      onClick={() => open()}
      className="flex items-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-300 transition-all hover:bg-violet-500/20 hover:border-violet-400 hover:text-violet-200 active:scale-95"
    >
      <span className={`h-2 w-2 rounded-full ${isConnected ? "bg-emerald-400" : "bg-slate-500"}`} />
      {isConnected && address ? formatAddress(address) : "Connect Wallet"}
    </button>
  );
}
