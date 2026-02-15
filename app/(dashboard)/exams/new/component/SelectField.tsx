import React from "react";
import { ChevronDown } from "lucide-react";

export default function SelectField({
  label,
  value,
  options,
}: {
  label: string;
  value: string;
  options: string[];
}) {
  return (
    <div>
      <label className="block text-[11px] sm:text-[12px] font-extrabold tracking-[1.2px] uppercase text-slate-400 mb-2">
        {label}
      </label>
      <div className="relative">
        <select
          className="w-full h-11 rounded-xl border border-slate-200 bg-slate-50/50 px-4 pr-10 outline-none text-slate-700 focus:bg-white focus:border-[#135BEC] focus:ring-4 focus:ring-blue-100 transition text-sm sm:text-base"
          defaultValue={value}
          aria-label={label}
        >
          <option value={value}>{value}</option>
          {options.filter((o) => o !== value).map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
      </div>
    </div>
  );
}
