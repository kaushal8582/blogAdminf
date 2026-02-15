import React from "react";
import Link from "next/link";
import { Trash2, LogOut, Save } from "lucide-react";

export default function BottomActionBar() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="h-10 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 font-extrabold hover:bg-slate-50 transition flex items-center gap-2"
        >
          <Trash2 size={16} />
          Discard Post
        </button>
        <p className="text-[12px] text-slate-400 hidden md:block">
          This draft is only visible to admins.
        </p>
      </div>

      <div className="flex items-center gap-2 justify-end">
        <Link
          href="/jobs"
          className="h-10 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 font-extrabold hover:bg-slate-50 transition flex items-center gap-2"
        >
          <LogOut size={16} />
          Exit Editor
        </Link>
        <button
          type="button"
          className="h-10 px-5 rounded-xl bg-[#135BEC] text-white font-extrabold shadow-[0_10px_15px_-3px_rgba(19,91,236,0.20),0_4px_6px_-4px_rgba(19,91,236,0.20)] hover:opacity-95 transition flex items-center gap-2"
        >
          <Save size={16} />
          Save Changes
        </button>
      </div>
    </div>
  );
}
