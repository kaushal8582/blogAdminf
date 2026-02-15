import React from "react";
import { Share2, ChevronRight } from "lucide-react";

export default function SocialPreviewRow() {
  return (
    <button
      type="button"
      className="w-full bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex items-center justify-between hover:bg-slate-50 transition text-left"
    >
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 shrink-0">
          <Share2 size={18} />
        </div>
        <p className="font-extrabold text-slate-900 text-sm sm:text-base">Social Preview</p>
      </div>
      <ChevronRight size={18} className="text-slate-400 shrink-0" />
    </button>
  );
}
