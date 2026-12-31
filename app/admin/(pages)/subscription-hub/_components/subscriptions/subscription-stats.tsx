import { ShoppingBag, TrendingUp, UsersRound, Wallet } from "lucide-react";

import type { SubscriptionStatItem } from "@/types/subscription-hub/subscription.type";

interface SubscriptionStatsProps {
  stats: SubscriptionStatItem[];
}

const statVisuals: Record<string, { icon: typeof UsersRound; className: string }> = {
  students: { icon: UsersRound, className: "bg-[#C8F5A0] text-[#2E5A12]" },
  active: { icon: ShoppingBag, className: "bg-[#75FF33] text-[#2E5A12]" },
  purchases: { icon: Wallet, className: "bg-[#FDE2CC] text-[#B45309]" },
  conversion: { icon: TrendingUp, className: "bg-[#2E5A12] text-white" },
};

const SubscriptionStats = ({ stats }: SubscriptionStatsProps) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const { icon: Icon, className } =
          statVisuals[stat.id] ?? statVisuals.students;

        return (
          <div
            key={stat.id}
            className="flex items-start justify-between gap-3 rounded-3xl border border-[#EEF1EE] bg-white p-5 shadow-sm"
          >
            <div className="min-w-0">
              <p className="text-3xl font-bold text-[#202420]">{stat.value}</p>
              <p className="mt-1 text-xs text-[#657069]">{stat.label}</p>
            </div>
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${className}`}
            >
              <Icon className="h-5 w-5" />
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default SubscriptionStats;
