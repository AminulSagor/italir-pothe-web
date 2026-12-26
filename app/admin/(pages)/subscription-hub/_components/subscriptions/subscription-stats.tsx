import { ShoppingBag, TrendingUp, UsersRound, Wallet } from "lucide-react";

import StatCard, { StatTone } from "@/components/UI/cards/stat-card";
import type { SubscriptionStatItem } from "@/types/subscription-hub/subscription.type";

interface SubscriptionStatsProps {
  stats: SubscriptionStatItem[];
}

const statVisuals: Record<string, { icon: typeof UsersRound; tone: StatTone }> = {
  students: { icon: UsersRound, tone: "lime" },
  active: { icon: ShoppingBag, tone: "lime" },
  purchases: { icon: Wallet, tone: "orange" },
  conversion: { icon: TrendingUp, tone: "dark" },
};

const SubscriptionStats = ({ stats }: SubscriptionStatsProps) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const visual = statVisuals[stat.id] ?? statVisuals.students;

        return (
          <StatCard
            key={stat.id}
            label={stat.label}
            value={stat.value}
            caption={stat.caption}
            icon={visual.icon}
            tone={visual.tone}
          />
        );
      })}
    </div>
  );
};

export default SubscriptionStats;
