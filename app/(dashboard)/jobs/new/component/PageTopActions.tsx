import React from "react";
import { Sparkles, Eye } from "lucide-react";

export default function PageTopActions() {
  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3 justify-end">
      <button
        type="button"
        className="h-10 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 font-extrabold hover:bg-slate-50 transition"
      >
        Save Draft
      </button>

      <button
        type="button"
        className="h-10 px-4 rounded-xl bg-blue-50 border border-blue-200 text-[#135BEC] font-extrabold hover:bg-blue-100 transition flex items-center gap-2"
      >
        <Sparkles size={16} />
        Generate AI Draft
      </button>

      <button
        type="button"
        className="h-10 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 font-extrabold hover:bg-slate-50 transition flex items-center gap-2"
      >
        <Eye size={16} />
        Preview
      </button>

      <button
        type="button"
        className="h-10 px-5 rounded-xl bg-[#135BEC] text-white font-extrabold shadow-[0_10px_15px_-3px_rgba(19,91,236,0.20),0_4px_6px_-4px_rgba(19,91,236,0.20)] hover:opacity-95 transition"
      >
        Publish
      </button>
    </div>
  );
}
