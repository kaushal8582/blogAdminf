import React from "react";
import { Bell, GraduationCap } from "lucide-react";

export default function AdminTopbar({
  rightText,
}: {
  rightText?: string;
}) {
  return (
    <header className="bg-white border border-slate-200 rounded-2xl mb-4">
      <div className="px-4 sm:px-6 py-3 sm:py-4 h-auto min-h-[56px] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-10 w-10 rounded-xl bg-[#135BEC] text-white flex items-center justify-center shrink-0">
            <GraduationCap size={18} />
          </div>
          <div className="font-extrabold text-slate-900 text-sm sm:text-base truncate">SarkariPortal Admin</div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {rightText ? (
            <p className="hidden sm:block text-[13px] text-slate-500 truncate max-w-[200px]">{rightText}</p>
          ) : null}

          <button
            type="button"
            className="h-10 w-10 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-600"
            aria-label="Notifications"
          >
            <Bell size={18} />
          </button>

          <div className="h-10 w-10 rounded-full bg-blue-50 text-[#135BEC] font-extrabold flex items-center justify-center text-[12px]">
            AD
          </div>
        </div>
      </div>
    </header>
  );
}
