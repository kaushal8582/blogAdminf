import React, { useMemo } from "react";
import CardShell from "./CardShell";
import ActivityItem from "./ActivityItem";
import type { Activity } from "./types";

export default function RecentActivityCard() {
  const items = useMemo<Activity[]>(
    () => [
      { id: "1", tone: "blue", icon: "edit", titleBold: "Suresh", titleRest: " updated SSC CGL syllabus", time: "2 mins ago" },
      { id: "2", tone: "green", icon: "check", titleBold: "Admin-02", titleRest: " approved RRB NTPC notification", time: "45 mins ago" },
      { id: "3", tone: "indigo", icon: "sparkle", titleBold: "System", titleRest: " sent newsletter to 85k users", time: "2 hours ago" },
      { id: "4", tone: "orange", icon: "alert", titleBold: "UPSC", titleRest: " Civil Services alert deadline approaching", time: "5 hours ago" },
    ],
    []
  );

  return (
    <CardShell title="Recent Activity">
      <div className="space-y-6">
        {items.map((it, idx) => (
          <div key={it.id} className={idx === items.length - 1 ? "[&>div>div:last-child>div.absolute]:hidden" : ""}>
            <ActivityItem item={it} />
          </div>
        ))}
      </div>

      <button type="button" className="mt-4 sm:mt-6 w-full h-10 sm:h-11 rounded-xl bg-blue-50 text-[#135BEC] font-extrabold hover:bg-blue-100 transition text-sm sm:text-base">
        View All Activities
      </button>
    </CardShell>
  );
}
