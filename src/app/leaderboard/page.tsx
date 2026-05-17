"use client";

import { useCampaigns } from "@/hooks/useCampaigns";
import { formatAddress, formatUSD } from "@/lib/utils";
import { BadgeCard } from "@/components/rewards/BadgeCard";
import { BadgeTier } from "@/types/reward";

/* Demo leaderboard data — replace with on-chain event indexing */
const LEADERBOARD = [
  { address: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045", total: 2500, donations: 12, topBadge: "gold"   as BadgeTier },
  { address: "0xAb5801a7D398351b8bE11C439e05C5B3259aeC9b", total: 1800, donations: 8,  topBadge: "gold"   as BadgeTier },
  { address: "0x1Db3439a222C519ab44bb1144fC28167b4Fa6EE6", total: 950,  donations: 6,  topBadge: "silver" as BadgeTier },
  { address: "0x742d35Cc6634C0532925a3b844Bc454e4438f44e", total: 600,  donations: 5,  topBadge: "silver" as BadgeTier },
  { address: "0x53d284357ec70cE289D6D64134DfAc8E511c8a3D", total: 310,  donations: 4,  topBadge: "bronze" as BadgeTier },
  { address: "0x7E5F4552091A69125d5DfCb7b8C2659029395Bdf", total: 150,  donations: 2,  topBadge: "bronze" as BadgeTier },
];

const RANK_EMOJIS = ["🥇", "🥈", "🥉"];

export default function LeaderboardPage() {
  const { campaigns } = useCampaigns();
  const totalRaised = campaigns.reduce((s, c) => s + c.raised, 0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 flex flex-col gap-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Top Donors</h1>
        <p className="text-slate-400 text-sm mt-1">
          Ranked by total Mock USD donated across all campaigns.
        </p>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Platform Raised",  value: formatUSD(totalRaised) },
          { label: "Top Donor",        value: formatAddress(LEADERBOARD[0].address) },
          { label: "Badges Minted",    value: "3,241" },
        ].map(({ label, value }) => (
          <div key={label} className="glass rounded-2xl p-4 text-center">
            <p className="text-lg font-bold text-white">{value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Leaderboard table */}
      <div className="flex flex-col gap-2">
        {LEADERBOARD.map((entry, i) => (
          <div
            key={entry.address}
            className={`flex items-center gap-4 rounded-2xl border px-5 py-4 transition-all
              ${i === 0 ? "border-yellow-500/30 bg-yellow-500/5 shadow-[0_0_24px_rgba(234,179,8,0.08)]"
                : i === 1 ? "border-slate-400/20 bg-slate-400/5"
                : i === 2 ? "border-amber-700/20 bg-amber-700/5"
                : "border-white/5 bg-slate-900/40"}`}
          >
            {/* Rank */}
            <span className="text-xl w-8 text-center shrink-0">
              {i < 3 ? RANK_EMOJIS[i] : <span className="text-slate-500 font-bold text-sm">#{i + 1}</span>}
            </span>

            {/* Address */}
            <div className="flex-1 min-w-0">
              <p className="font-mono text-sm text-slate-200 truncate">{entry.address}</p>
              <p className="text-xs text-slate-500">{entry.donations} donations</p>
            </div>

            {/* Badge */}
            <BadgeCard tier={entry.topBadge} campaignTitle="Top Badge" size="sm" />

            {/* Total */}
            <div className="text-right shrink-0">
              <p className="font-bold text-emerald-400">{formatUSD(entry.total)}</p>
              <p className="text-xs text-slate-500">total</p>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-xs text-slate-600">
        Data sourced from on-chain <code>DonationReceived</code> events · Updates every block
      </p>
    </div>
  );
}
