"use client";

import { Campaign } from "@/types/campaign";

const STATIC_CAMPAIGNS: Campaign[] = [
  {
    id: 1,
    title: "Reforest the Amazon",
    description: "Plant native tree species to restore degraded rainforest ecosystems and protect biodiversity across South America.",
    category: "Environment",
    goal: 50000,
    raised: 23400,
    donors: 641,
    emoji: "🌳",
    color: "from-emerald-600 to-green-400",
    endDate: "2026-12-31",
  },
  {
    id: 2,
    title: "Education for Uganda",
    description: "Fund classrooms, textbooks, and teacher training for 5,000 children in rural Ugandan communities.",
    category: "Education",
    goal: 25000,
    raised: 18750,
    donors: 412,
    emoji: "📚",
    color: "from-blue-600 to-cyan-400",
    endDate: "2026-09-30",
  },
  {
    id: 3,
    title: "Clean Water Initiative",
    description: "Install solar-powered water purification systems in drought-affected villages across East Africa.",
    category: "Humanitarian",
    goal: 35000,
    raised: 8120,
    donors: 198,
    emoji: "💧",
    color: "from-sky-600 to-indigo-400",
    endDate: "2026-11-15",
  },
  {
    id: 4,
    title: "Ocean Plastic Cleanup",
    description: "Deploy autonomous ocean drones to collect micro-plastic waste from Pacific garbage patches.",
    category: "Environment",
    goal: 80000,
    raised: 41600,
    donors: 1024,
    emoji: "🌊",
    color: "from-teal-600 to-cyan-300",
    endDate: "2027-03-01",
  },
  {
    id: 5,
    title: "Mental Health Access",
    description: "Provide free online therapy sessions to underserved communities with licensed counselors.",
    category: "Health",
    goal: 20000,
    raised: 6300,
    donors: 173,
    emoji: "🧠",
    color: "from-violet-600 to-purple-400",
    endDate: "2026-08-20",
  },
  {
    id: 6,
    title: "Refugee Tech Skills",
    description: "Train 2,000 refugees in coding, data analysis, and UX design to rebuild careers and livelihoods.",
    category: "Education",
    goal: 40000,
    raised: 31200,
    donors: 857,
    emoji: "💻",
    color: "from-orange-600 to-amber-400",
    endDate: "2026-10-01",
  },
];

export function useCampaigns() {
  return { campaigns: STATIC_CAMPAIGNS, isLoading: false };
}

export function useCampaignById(id: number) {
  const campaign = STATIC_CAMPAIGNS.find((c) => c.id === id);
  return { campaign };
}
