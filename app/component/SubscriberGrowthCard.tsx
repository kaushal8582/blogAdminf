import React from "react";
import { ChevronDown } from "lucide-react";
import CardShell from "./CardShell";

export default function SubscriberGrowthCard() {
  return (
    <CardShell
      title="Subscribers Growth"
      right={
        <div className="relative">
          <select className="h-9 sm:h-10 rounded-xl border border-slate-200 bg-white px-3 sm:px-4 pr-9 sm:pr-10 text-slate-700 outline-none text-sm sm:text-base">
            <option>Last 6 Months</option>
            <option>Last 12 Months</option>
            <option>This Year</option>
          </select>
          <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
        </div>
      }
    >
      <p className="text-slate-500 text-[13px] -mt-2 mb-4">
        Monthly overview of new platform registrations
      </p>

      <div className="h-[240px] sm:h-[280px] xl:h-[320px] rounded-xl bg-[#F8FAFC] border border-slate-100" />

      <div className="mt-4 flex items-center justify-between text-[10px] sm:text-[11px] font-bold text-slate-400 px-1 sm:px-2">
        <span>MAY</span><span>JUN</span><span>JUL</span><span>AUG</span><span>SEP</span><span>OCT</span>
      </div>
    </CardShell>
  );
}
