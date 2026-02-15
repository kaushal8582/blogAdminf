import React from "react";
import Link from "next/link";
import { Search, Plus } from "lucide-react";

export default function TopSearchBar() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div className="relative w-full sm:max-w-[480px]">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <input
          className="w-full h-11 rounded-xl border border-slate-200 bg-slate-50/50 pl-11 pr-4 outline-none text-slate-700 placeholder:text-slate-400 focus:bg-white focus:border-[#135BEC] focus:ring-4 focus:ring-blue-100 transition text-sm sm:text-base"
          placeholder="Search exams, bodies, or dates..."
          type="search"
          aria-label="Search exams"
        />
      </div>

      <Link
        href="/exams/new"
        className="h-11 px-5 rounded-xl bg-[#135BEC] text-white font-extrabold shadow-[0_10px_15px_-3px_rgba(19,91,236,0.20),0_4px_6px_-4px_rgba(19,91,236,0.20)] hover:opacity-95 transition flex items-center justify-center gap-2 w-full sm:w-auto"
      >
        <Plus size={18} />
        Schedule New Exam
      </Link>
    </div>
  );
}
