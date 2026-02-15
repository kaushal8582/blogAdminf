import React from "react";
import { X } from "lucide-react";

function Chip({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-50 border border-blue-100 text-[#135BEC] text-[12px] font-extrabold">
      {text}
      <button type="button" className="text-[#135BEC]/70 hover:text-[#135BEC]" aria-label={`Remove ${text}`}>
        <X size={14} />
      </button>
    </span>
  );
}

export default function KeywordChips() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
      <p className="text-[11px] font-extrabold tracking-[1.4px] uppercase text-slate-400 mb-3">
        Focus Keywords
      </p>

      <div className="flex flex-wrap gap-2">
        <Chip text="SSC CGL 2024" />
        <Chip text="Govt Jobs" />

        <input
          type="text"
          className="h-9 px-3 rounded-lg border border-slate-200 bg-white text-[12px] outline-none placeholder:text-slate-400 min-w-[120px] flex-1"
          placeholder="Add keyword..."
        />
      </div>
    </div>
  );
}
