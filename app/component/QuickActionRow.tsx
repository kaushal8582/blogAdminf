import React, { useMemo } from "react";
import QuickActionCard from "./QuickActionCard";
import type { QuickAction } from "./types";

export default function QuickActionsRow() {
  const actions = useMemo<QuickAction[]>(
    () => [
      { id: "1", label: "Add New Job", tone: "primary", icon: "plus", href: "/jobs" },
      { id: "2", label: "Post Result", tone: "neutral", icon: "file", href: "/results" },
      { id: "3", label: "Update Syllabus", tone: "neutral", icon: "refresh", href: "/syllabus" },
      { id: "4", label: "Send Newsletter", tone: "neutral", icon: "send", href: "/subscribers" },
    ],
    []
  );

  return (
    <div>
      <p className="text-[12px] font-extrabold tracking-[1.6px] uppercase text-slate-400 mb-3">
        Quick Actions
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
        {actions.map((a) => (
          <QuickActionCard key={a.id} item={a} />
        ))}
      </div>
    </div>
  );
}
