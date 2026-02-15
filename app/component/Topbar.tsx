import React from "react";
import { Bell, Menu, Search } from "lucide-react";

export default function Topbar({ onOpenMobile }: { onOpenMobile: () => void }) {
  return (
    <div className="sticky top-0 z-30 bg-[#F8FAFC]/90 backdrop-blur border-b border-slate-200 shrink-0">
      <div className="px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
          <button
            type="button"
            onClick={onOpenMobile}
            className="lg:hidden h-9 w-9 sm:h-10 sm:w-10 rounded-xl hover:bg-slate-100 flex items-center justify-center shrink-0"
            aria-label="Open menu"
          >
            <Menu size={18} className="text-slate-700" />
          </button>

          <div className="relative flex-1 min-w-0 max-w-[820px]">
            <Search size={16} className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              className="w-full h-10 sm:h-11 pl-9 sm:pl-11 pr-3 sm:pr-4 rounded-xl border border-slate-200 bg-white outline-none text-slate-700 placeholder:text-slate-400 text-sm sm:text-base"
              placeholder="Search jobs, notifications..."
              type="search"
              aria-label="Search"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <div className="text-right hidden sm:block">
            <p className="text-slate-900 font-extrabold leading-tight text-sm">Welcome, Admin</p>
            <p className="text-[11px] sm:text-[12px] text-slate-400 font-semibold tracking-wide uppercase">
              12 Oct 2023
            </p>
          </div>

          <button type="button" className="relative h-9 w-9 sm:h-11 sm:w-11 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 flex items-center justify-center" aria-label="Notifications">
            <Bell size={18} className="text-slate-700" />
            <span className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 h-2 w-2 rounded-full bg-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
}
