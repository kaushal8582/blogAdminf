import React from "react";
import { Search } from "lucide-react";

export default function SearchField({
  value = "",
  onChange,
}: {
  value?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <div>
      <p className="text-[12px] font-extrabold tracking-[1.4px] uppercase text-slate-400 mb-2">
        Search Jobs
      </p>
      <div className="relative">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <input
          className="w-full h-11 rounded-xl border border-slate-200 bg-white pl-11 pr-4 outline-none text-slate-700 placeholder:text-slate-400 text-sm sm:text-base"
          placeholder="Search by job title or organization..."
          type="search"
          aria-label="Search jobs"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
        />
      </div>
    </div>
  );
}
