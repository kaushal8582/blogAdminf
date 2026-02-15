import React from "react";
import { Briefcase, FileText, Users, CalendarDays } from "lucide-react";
import type { StatItem } from "./types";

const iconMap: Record<StatItem["icon"], React.ReactNode> = {
  briefcase: <Briefcase size={18} />,
  file: <FileText size={18} />,
  users: <Users size={18} />,
  calendar: <CalendarDays size={18} />,
};

const toneMap: Record<StatItem["tone"], { iconBg: string; chipBg: string; chipText: string }> = {
  blue: { iconBg: "bg-blue-50 text-[#135BEC]", chipBg: "bg-green-100", chipText: "text-green-700" },
  orange: { iconBg: "bg-orange-50 text-orange-600", chipBg: "bg-slate-100", chipText: "text-slate-600" },
  green: { iconBg: "bg-blue-50 text-[#135BEC]", chipBg: "bg-green-100", chipText: "text-green-700" },
  purple: { iconBg: "bg-purple-50 text-purple-600", chipBg: "bg-slate-100", chipText: "text-slate-600" },
};

export default function StatCard({ item }: { item: StatItem }) {
  const tone = toneMap[item.tone];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 min-w-0">
      <div className="flex items-start justify-between gap-3">
        <div className={`h-10 w-10 sm:h-12 sm:w-12 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 ${tone.iconBg}`}>
          {iconMap[item.icon]}
        </div>

        {item.chip ? (
          <span className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-[12px] font-bold shrink-0 ${tone.chipBg} ${tone.chipText}`}>
            {item.chip}
          </span>
        ) : null}
      </div>

      <p className="mt-3 sm:mt-4 text-slate-500 font-medium text-sm sm:text-base truncate">{item.label}</p>
      <p className="mt-1 text-xl sm:text-[26px] font-extrabold text-slate-900 truncate">{item.value}</p>
    </div>
  );
}
