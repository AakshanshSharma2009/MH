"use client";

import { cn } from "@/lib/utils";

export type UGFStage = "idle" | "quoting" | "settling" | "executing" | "confirmed" | "error";

interface Step {
  id: UGFStage;
  label: string;
  description: string;
  icon: string;
}

const STEPS: Step[] = [
  { id: "quoting",   label: "Quote",      description: "Fetching gas cost in Mock USD",       icon: "💬" },
  { id: "settling",  label: "Settlement", description: "Authorising Mock USD payment via UGF", icon: "💸" },
  { id: "executing", label: "Execution",  description: "Broadcasting to Base Sepolia",         icon: "⚡" },
  { id: "confirmed", label: "Confirmed",  description: "Transaction confirmed on-chain",        icon: "✅" },
];

const ORDER: UGFStage[] = ["quoting", "settling", "executing", "confirmed"];

function getStepStatus(stepId: UGFStage, current: UGFStage): "idle" | "active" | "done" | "error" {
  if (current === "error") return stepId === ORDER[ORDER.indexOf(current) - 1] ? "error" : "idle";
  if (current === "idle") return "idle";
  const ci = ORDER.indexOf(current);
  const si = ORDER.indexOf(stepId);
  if (si < ci) return "done";
  if (si === ci) return "active";
  return "idle";
}

interface TransactionStepperProps {
  stage: UGFStage;
  errorMessage?: string;
  className?: string;
}

export function TransactionStepper({ stage, errorMessage, className }: TransactionStepperProps) {
  if (stage === "idle") return null;

  return (
    <div className={cn("rounded-2xl border border-white/10 bg-slate-900/80 backdrop-blur-md p-5", className)}>
      <div className="flex items-center gap-2 mb-5">
        <div className="h-2 w-2 rounded-full bg-violet-400 animate-pulse" />
        <p className="text-xs font-semibold text-violet-300 uppercase tracking-widest">Gas Status Tracker</p>
      </div>

      <ol className="flex flex-col gap-3">
        {STEPS.map((step, idx) => {
          const status = getStepStatus(step.id, stage);
          return (
            <li key={step.id} className="flex items-start gap-3">
              {/* connector line */}
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm transition-all duration-500",
                    status === "done"   && "border-emerald-500 bg-emerald-500/20 text-emerald-300",
                    status === "active" && "border-violet-400 bg-violet-500/20 text-violet-300 shadow-[0_0_12px_rgba(139,92,246,0.4)]",
                    status === "idle"   && "border-slate-700 bg-slate-800 text-slate-500",
                    status === "error"  && "border-rose-500 bg-rose-500/20 text-rose-300",
                  )}
                >
                  {status === "active" ? (
                    <span className="h-3 w-3 rounded-full bg-violet-400 animate-ping" />
                  ) : status === "done" ? (
                    "✓"
                  ) : (
                    step.icon
                  )}
                </div>
                {idx < STEPS.length - 1 && (
                  <div className={cn("w-px flex-1 mt-1", status === "done" ? "bg-emerald-500/40" : "bg-slate-700")} style={{ minHeight: 12 }} />
                )}
              </div>

              <div className="pb-3">
                <p className={cn(
                  "text-sm font-semibold",
                  status === "done"   && "text-emerald-300",
                  status === "active" && "text-violet-200",
                  status === "idle"   && "text-slate-500",
                  status === "error"  && "text-rose-300",
                )}>
                  {step.label}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{step.description}</p>
                {status === "error" && errorMessage && (
                  <p className="text-xs text-rose-400 mt-1">⚠ {errorMessage}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
