import React from "react";
import { Pencil, CheckCircle2, Sparkles, AlertTriangle } from "lucide-react";
import type { Activity } from "./types";

const iconMap: Record<Activity["icon"], React.ReactNode> = {
  edit: <Pencil size={16} />,
  check: <CheckCircle2 size={16} />,
  sparkle: <Sparkles size={16} />,
  alert: <AlertTriangle size={16} />,
};

const toneMap: Record<Activity["tone"], string> = {
  blue: "bg-blue-500",
  green: "bg-green-500",
  indigo: "bg-indigo-600",
  orange: "bg-orange-500",
};

export default function ActivityItem({ item }: { item: Activity }) {
  return (
    <div className="flex items-start gap-3 sm:gap-4 min-w-0">
      <div className="relative shrink-0">
        <div className={`h-9 w-9 sm:h-10 sm:w-10 rounded-full ${toneMap[item.tone]} text-white flex items-center justify-center`}>
          {iconMap[item.icon]}
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 top-9 sm:top-10 h-10 w-px bg-slate-200" />
      </div>

      <div className="pt-0.5 min-w-0 flex-1">
        <p className="text-slate-900 font-semibold leading-5 sm:leading-6 text-sm sm:text-base">
          <span className="text-[#135BEC] font-extrabold">{item.titleBold}</span>
          {item.titleRest}
        </p>
        <p className="mt-1 text-[11px] sm:text-[12px] text-slate-400">{item.time}</p>
      </div>
    </div>
  );
}
