const get = (key: string, fallback = "") => process.env[key] ?? fallback;

export const env = {
  walletConnectProjectId: get("NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID"),
  rpcUrl: get("NEXT_PUBLIC_BASE_SEPOLIA_RPC_URL", "https://sepolia.base.org"),
  donationPortalAddress: get("NEXT_PUBLIC_DONATION_PORTAL_ADDRESS", "0x0000000000000000000000000000000000000000"),
  donorBadgeAddress: get("NEXT_PUBLIC_DONOR_BADGE_ADDRESS", "0x0000000000000000000000000000000000000000"),
};

export const isMissingConfig =
  !env.walletConnectProjectId ||
  env.donationPortalAddress === "0x0000000000000000000000000000000000000000";
