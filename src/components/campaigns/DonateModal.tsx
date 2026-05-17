"use client";

import { useState } from "react";
import { Campaign } from "@/types/campaign";
import { TransactionStepper, UGFStage } from "@/components/ui/TransactionStepper";
import { UGFPaymentButton } from "@/components/ugf/UGFPaymentButton";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { formatUSD, cn } from "@/lib/utils";

const PRESET_AMOUNTS = [0.1, 0.5, 1, 5];

interface DonateModalProps {
  campaign: Campaign;
  onClose: () => void;
}

export function DonateModal({ campaign, onClose }: DonateModalProps) {
  const [amount, setAmount] = useState(0.5);
  const [customAmount, setCustomAmount] = useState("");
  const [stage, setStage] = useState<UGFStage>("idle");
  const [errorMsg, setErrorMsg] = useState<string | undefined>();
  const [txConfirmed, setTxConfirmed] = useState(false);

  const resolvedAmount = customAmount ? parseFloat(customAmount) || 0 : amount;
  const isProcessing = stage !== "idle" && stage !== "confirmed" && stage !== "error";

  const handleSuccess = () => {
    setTxConfirmed(true);
  };

  const handleError = (err: Error) => {
    setStage("error");
    setErrorMsg(err.message);
  };

  const handleReset = () => {
    setStage("idle");
    setErrorMsg(undefined);
    setTxConfirmed(false);
  };

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={(e) => { if (e.target === e.currentTarget && !isProcessing) onClose(); }}
    >
      {/* Sheet */}
      <div className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-slate-900 border border-white/10 overflow-hidden shadow-2xl animate-slide-up">

        {/* Campaign header */}
        <div className={cn("relative h-24 bg-gradient-to-br flex items-center gap-4 px-6", campaign.color)}>
          <span className="text-4xl drop-shadow">{campaign.emoji}</span>
          <div>
            <p className="font-bold text-white text-base leading-tight">{campaign.title}</p>
            <p className="text-white/70 text-xs mt-0.5">{campaign.category}</p>
          </div>
          <button
            onClick={onClose}
            disabled={isProcessing}
            className="absolute top-4 right-4 text-white/60 hover:text-white text-lg disabled:opacity-30"
          >✕</button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          {/* Progress recap */}
          <ProgressBar raised={campaign.raised} goal={campaign.goal} />

          {!txConfirmed ? (
            <>
              {/* Amount selector */}
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                  Select Amount (Mock USD)
                </p>
                <div className="grid grid-cols-4 gap-2 mb-3">
                  {PRESET_AMOUNTS.map((a) => (
                    <button
                      key={a}
                      onClick={() => { setAmount(a); setCustomAmount(""); }}
                      className={cn(
                        "rounded-xl py-2.5 text-sm font-bold border transition-all duration-300 relative overflow-hidden",
                        amount === a && !customAmount
                          ? "bg-violet-600/20 border-violet-400 text-violet-100 shadow-[0_0_15px_rgba(139,92,246,0.4)] scale-105 z-10"
                          : "bg-slate-800/80 border-white/5 text-slate-400 hover:border-violet-500/30 hover:bg-slate-800 hover:text-white"
                      )}
                    >
                      {amount === a && !customAmount && <div className="absolute inset-0 bg-gradient-to-t from-violet-500/20 to-transparent pointer-events-none" />}
                      ${a}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min={0.1}
                  step={0.1}
                  placeholder="Custom amount…"
                  value={customAmount}
                  onChange={(e) => { setCustomAmount(e.target.value); setAmount(0); }}
                  className="w-full rounded-xl bg-slate-900/50 border border-white/10 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-400 transition-all shadow-inner"
                />
              </div>

              {/* Badge tier hint */}
              <div className="flex gap-3 text-xs">
                {[["🥉 Bronze", "$0.1+"], ["🥈 Silver", "$1+"], ["🥇 Gold", "$5+"]].map(([tier, req]) => (
                  <div
                    key={tier}
                    className={cn(
                      "flex-1 rounded-xl border py-2 text-center transition-all",
                      resolvedAmount >= parseInt(req.replace(/\D/g, ""))
                        ? "border-violet-500/40 bg-violet-500/10 text-violet-300"
                        : "border-white/5 bg-slate-800/50 text-slate-500"
                    )}
                  >
                    <div className="font-medium">{tier}</div>
                    <div className="text-slate-500">{req}</div>
                  </div>
                ))}
              </div>

              {/* Gas Status Tracker */}
              {stage !== "idle" && (
                <TransactionStepper stage={stage} errorMessage={errorMsg} />
              )}

              {/* UGF Button */}
              <UGFPaymentButton
                campaignId={campaign.id}
                amountUSD={resolvedAmount}
                onStageChange={setStage}
                onSuccess={handleSuccess}
                onError={handleError}
                disabled={resolvedAmount <= 0 || isProcessing}
              />

              {stage === "error" && (
                <button onClick={handleReset} className="text-xs text-slate-500 hover:text-slate-300 text-center transition-colors">
                  ↩ Try again
                </button>
              )}
            </>
          ) : (
            /* Success state */
            <div className="flex flex-col items-center gap-4 py-6">
              <div className="h-16 w-16 rounded-full bg-emerald-500/20 flex items-center justify-center text-3xl">✅</div>
              <div className="text-center">
                <p className="text-lg font-bold text-white">Donation Confirmed!</p>
                <p className="text-slate-400 text-sm mt-1">
                  Your {formatUSD(resolvedAmount)} donation to <span className="text-violet-300">{campaign.title}</span> is on-chain.
                </p>
              </div>
              <TransactionStepper stage="confirmed" />
              <div className="rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-3 text-center">
                <p className="text-violet-300 text-sm font-semibold">🏅 NFT Badge Queued</p>
                <p className="text-violet-400/70 text-xs mt-0.5">Your reward badge will appear in your wallet shortly.</p>
              </div>
              <button
                onClick={onClose}
                className="w-full rounded-xl border border-white/10 py-3 text-sm text-slate-300 hover:text-white hover:border-white/20 transition-all"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
