import React from "react";
import { MapPin } from "lucide-react";

export default function MapPreviewCard() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="px-4 sm:px-5 py-3 sm:py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <p className="font-extrabold text-slate-900 text-[12px] sm:text-[13px]">
          Recruitment Center Geographic Reach
        </p>
        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-600">
          Interactive Preview
        </span>
      </div>

      <div className="h-[180px] sm:h-[220px] bg-slate-200 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-300 to-slate-200" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="h-10 w-10 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-[#135BEC]">
            <MapPin size={18} />
          </div>
          <span className="mt-2 px-3 py-1 rounded-full bg-white/90 border border-slate-200 text-slate-800 text-[12px] font-extrabold">
            Multi-Regional Posting
          </span>
        </div>
      </div>
    </div>
  );
}
