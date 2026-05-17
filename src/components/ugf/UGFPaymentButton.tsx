"use client";

import { useUGFModal } from "@tychilabs/react-ugf";
import { encodeFunctionData } from "viem";
import { useEthersSigner } from "@/hooks/useEthersSigner";
import { DONATION_PORTAL_ADDRESS, DONATION_PORTAL_ABI } from "@/config/contracts";
import { UGFStage } from "@/components/ui/TransactionStepper";
import { useAccount } from "wagmi";

interface UGFPaymentButtonProps {
  campaignId: number;
  amountUSD: number;
  onStageChange: (stage: UGFStage) => void;
  onSuccess: (txHash?: string) => void;
  onError: (err: Error) => void;
  disabled?: boolean;
}

export function UGFPaymentButton({
  campaignId,
  amountUSD,
  onStageChange,
  onSuccess,
  onError,
  disabled,
}: UGFPaymentButtonProps) {
  const { openUGF } = useUGFModal();
  const signer = useEthersSigner();
  const { isConnected } = useAccount();

  const handleDonate = async () => {
    if (!signer) {
      onError(new Error("Please connect your wallet first."));
      return;
    }

    try {
      // Step 1: Build calldata
      onStageChange("quoting");

      const data = encodeFunctionData({
        abi: DONATION_PORTAL_ABI,
        functionName: "donate",
        args: [BigInt(campaignId)],
      });

      // Step 2: Open UGF modal — handles Quote + Settlement internally
      onStageChange("settling");

      await openUGF({
        signer,
        tx: {
          to: DONATION_PORTAL_ADDRESS,
          data,
          value: 0n,
        },
        destChainId: "84532", // Base Sepolia
      });

      // Step 3: UGF resolved — tx is broadcasting
      onStageChange("executing");

      // Step 4: Short finality wait, then confirm
      await new Promise((r) => setTimeout(r, 2500));
      onStageChange("confirmed");
      onSuccess();
    } catch (err) {
      onError(err instanceof Error ? err : new Error("Transaction failed"));
    }
  };

  const isReady = isConnected && !!signer;

  return (
    <button
      onClick={handleDonate}
      disabled={disabled || !isReady}
      className="w-full rounded-xl py-4 text-base font-bold transition-all duration-200
        bg-gradient-to-r from-violet-600 to-indigo-500
        hover:from-violet-500 hover:to-indigo-400
        hover:shadow-[0_4px_24px_rgba(139,92,246,0.45)]
        active:scale-95
        disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none"
    >
      {!isConnected
        ? "Connect Wallet to Donate"
        : !signer
        ? "Preparing Signer…"
        : `Pay ${amountUSD} Mock USD via UGF`}
    </button>
  );
}
