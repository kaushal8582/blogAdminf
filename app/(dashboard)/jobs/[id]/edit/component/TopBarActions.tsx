import React from "react";
import { Eye } from "lucide-react";

export default function TopBarActions() {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        className="h-10 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 font-extrabold hover:bg-slate-50 transition flex items-center gap-2"
      >
        <Eye size={16} />
        Preview
      </button>
      <button
        type="button"
        className="h-10 px-4 rounded-xl bg-blue-50 border border-blue-200 text-[#135BEC] font-extrabold hover:bg-blue-100 transition"
      >
        Update Status
      </button>
    </div>
  );
}
