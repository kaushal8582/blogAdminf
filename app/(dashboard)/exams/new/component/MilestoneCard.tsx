import React from "react";
import { Calendar, Clock } from "lucide-react";

export default function MilestoneCard({
  title,
  date,
  time,
  active,
}: {
  title: string;
  date: string;
  time: string;
  active?: boolean;
}) {
  return (
    <div
      className={[
        "rounded-2xl border bg-white p-4 sm:p-5",
        active ? "border-blue-200 ring-4 ring-blue-50" : "border-slate-200",
      ].join(" ")}
    >
      <p className="text-[11px] sm:text-[12px] font-extrabold tracking-widest text-slate-400">
        {title.toUpperCase()}
      </p>

      <div className="mt-4 space-y-3">
        <div className="h-11 rounded-xl border border-slate-200 bg-slate-50 flex items-center gap-3 px-4">
          <Calendar size={16} className="text-slate-400 shrink-0" />
          <span className="text-slate-800 font-semibold text-sm">{date}</span>
        </div>

        <div className="h-11 rounded-xl border border-slate-200 bg-slate-50 flex items-center gap-3 px-4">
          <Clock size={16} className="text-slate-400 shrink-0" />
          <span className="text-slate-800 font-semibold text-sm">{time}</span>
        </div>
      </div>
    </div>
  );
}
