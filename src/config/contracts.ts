import { env } from "@/config/env";
import type { Abi } from "viem";

export const DONATION_PORTAL_ADDRESS = env.donationPortalAddress as `0x${string}`;
export const DONOR_BADGE_ADDRESS = env.donorBadgeAddress as `0x${string}`;
export const BASE_SEPOLIA_CHAIN_ID = 84532;

export const DONATION_PORTAL_ABI: Abi = [
  {
    name: "donate",
    type: "function",
    stateMutability: "payable",
    inputs: [{ name: "campaignId", type: "uint256" }],
    outputs: [],
  },
  {
    name: "getCampaign",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "id", type: "uint256" }],
    outputs: [
      { name: "title", type: "string" },
      { name: "goal", type: "uint256" },
      { name: "raised", type: "uint256" },
      { name: "donors", type: "uint256" },
    ],
  },
  {
    name: "DonationReceived",
    type: "event",
    inputs: [
      { name: "donor", type: "address", indexed: true },
      { name: "campaignId", type: "uint256", indexed: true },
      { name: "amount", type: "uint256", indexed: false },
    ],
  },
] as const;

export const DONOR_BADGE_ABI: Abi = [
  {
    name: "mintBadge",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "recipient", type: "address" },
      { name: "tokenURI", type: "string" },
    ],
    outputs: [{ name: "tokenId", type: "uint256" }],
  },
  {
    name: "balanceOf",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "owner", type: "address" }],
    outputs: [{ name: "", type: "uint256" }],
  },
] as const;
