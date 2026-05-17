"use client";

import { useAccount, useReadContract, useWriteContract } from "wagmi";
import { DONATION_PORTAL_ADDRESS, DONATION_PORTAL_ABI } from "@/config/contracts";

export function useDonationPortal() {
  const { address } = useAccount();
  const { writeContractAsync, isPending, data: txHash } = useWriteContract();

  const donate = async (campaignId: number, valueWei: bigint = 0n) => {
    if (!address) throw new Error("Wallet not connected");
    return writeContractAsync({
      address: DONATION_PORTAL_ADDRESS,
      abi: DONATION_PORTAL_ABI,
      functionName: "donate",
      args: [BigInt(campaignId)],
      value: valueWei,
    });
  };

  return { donate, isPending, txHash };
}

export function useCampaignOnChain(campaignId: number) {
  const { data } = useReadContract({
    address: DONATION_PORTAL_ADDRESS,
    abi: DONATION_PORTAL_ABI,
    functionName: "getCampaign",
    args: [BigInt(campaignId)],
  });
  return { onChainData: data };
}
