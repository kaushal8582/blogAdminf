import React, { useMemo } from "react";
import StatCard from "./StatCard";
import type { StatItem } from "./types";

export default function StatsRow() {
  const stats = useMemo<StatItem[]>(
    () => [
      { id: "1", label: "Total Active Jobs", value: "1,240", chip: "+5%", tone: "blue", icon: "briefcase" },
      { id: "2", label: "New Results Today", value: "12", chip: "TODAY", tone: "orange", icon: "file" },
      { id: "3", label: "Total Subscribers", value: "85,420", chip: "+1.2k", tone: "green", icon: "users" },
      { id: "4", label: "Active Exams", value: "45", chip: "UPCOMING", tone: "purple", icon: "calendar" },
    ],
    []
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
      {stats.map((s) => (
        <StatCard key={s.id} item={s} />
      ))}
    </div>
  );
}
