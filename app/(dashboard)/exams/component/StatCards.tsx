import React from "react";
import { CalendarClock, CalendarCheck2, Timer } from "lucide-react";

function Card({
  icon,
  title,
  value,
  tone,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  tone: "blue" | "green" | "slate";
}) {
  const toneMap = {
    blue: "bg-blue-50 border-blue-100 text-[#135BEC]",
    green: "bg-green-50 border-green-100 text-green-700",
    slate: "bg-slate-50 border-slate-100 text-slate-700",
  } as const;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex items-center gap-4">
      <div className={`h-11 w-11 sm:h-12 sm:w-12 rounded-xl sm:rounded-2xl border flex items-center justify-center shrink-0 ${toneMap[tone]}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-slate-600 font-semibold text-sm sm:text-base">{title}</p>
        <p className="text-[20px] sm:text-[22px] font-extrabold text-slate-900">{value}</p>
      </div>
    </div>
  );
}

export default function StatCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card icon={<CalendarClock size={18} />} title="Upcoming Exams" value="14" tone="blue" />
      <Card icon={<Timer size={18} />} title="Ongoing Today" value="3" tone="green" />
      <Card icon={<CalendarCheck2 size={18} />} title="Completed (This Month)" value="28" tone="slate" />
    </div>
  );
}
