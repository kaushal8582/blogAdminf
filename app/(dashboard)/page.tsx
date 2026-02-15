import React from "react";
import StatsRow from "../component/StatRow";
import QuickActionsRow from "../component/QuickActionRow";
import SubscriberGrowthCard from "../component/SubscriberGrowthCard";
import RecentActivityCard from "../component/RecentActivityCard";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <StatsRow />
      <QuickActionsRow />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-6">
        <div className="xl:col-span-8 min-w-0">
          <SubscriberGrowthCard />
        </div>
        <div className="xl:col-span-4 min-w-0">
          <RecentActivityCard />
        </div>
      </div>
    </div>
  );
}
