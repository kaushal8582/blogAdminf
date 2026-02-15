"use client";

import React from "react";
import { LogOut, Settings } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function SidebarProfile() {
  const { user, logout } = useAuth();
  const initials = user?.name
    ? user.name.trim().split(/\s+/).map((s) => s[0]).join("").slice(0, 2).toUpperCase()
    : user?.email?.slice(0, 2).toUpperCase() ?? "AD";

  return (
    <div className="px-4 sm:px-5 pb-5 pt-2 shrink-0">
      <button type="button" className="w-full flex items-center gap-3 text-slate-600 hover:text-slate-800 transition text-left py-1">
        <Settings size={18} className="text-slate-500 shrink-0" />
        <span className="font-semibold truncate">Settings</span>
      </button>

      <div className="mt-4 sm:mt-6 flex items-center gap-3 min-w-0">
        <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center text-[#135BEC] font-extrabold text-sm shrink-0">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-extrabold text-slate-900 text-sm sm:text-base truncate">
            {user?.name || user?.email || "Admin"}
          </p>
          <p className="text-[11px] sm:text-[12px] text-slate-500 capitalize">{user?.role ?? "Admin"}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={logout}
        className="mt-3 w-full flex items-center gap-3 text-slate-600 hover:text-red-600 transition text-left py-2 px-1 rounded-lg hover:bg-slate-50"
      >
        <LogOut size={18} className="shrink-0" />
        <span className="font-semibold text-sm">Log out</span>
      </button>
    </div>
  );
}
