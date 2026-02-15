import React from "react";

function Counter({ value, max }: { value: number; max: number }) {
  const warn = value > max ? "text-red-600" : value > max * 0.85 ? "text-orange-600" : "text-slate-400";
  return (
    <span className={`text-[11px] font-extrabold ${warn}`}>
      {value} / {max}
    </span>
  );
}

export default function SeoMetaCard() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-[11px] font-extrabold tracking-[1.4px] uppercase text-slate-400">Meta Title</p>
          <Counter value={45} max={60} />
        </div>
        <input
          defaultValue="SSC CGL 2024 Notification - 17,000 Vacancies"
          className="w-full h-11 rounded-xl border border-slate-200 bg-slate-50/50 px-4 outline-none text-slate-700 focus:bg-white focus:border-[#135BEC] focus:ring-4 focus:ring-blue-100 transition text-sm"
        />
      </div>

      <div>
        <p className="text-[11px] font-extrabold tracking-[1.4px] uppercase text-slate-400 mb-2">URL Slug</p>
        <div className="flex items-center gap-2">
          <div className="h-11 px-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-500 font-semibold flex items-center text-sm shrink-0">
            /job/
          </div>
          <input
            defaultValue="ssc-cgl-2024-notification"
            className="flex-1 min-w-0 h-11 rounded-xl border border-slate-200 bg-slate-50/50 px-4 outline-none text-slate-700 focus:bg-white focus:border-[#135BEC] focus:ring-4 focus:ring-blue-100 transition text-sm"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-[11px] font-extrabold tracking-[1.4px] uppercase text-slate-400">Meta Description</p>
          <Counter value={92} max={160} />
        </div>
        <textarea
          defaultValue="Apply for SSC CGL 2024 Recruitment. Check vacancy details, eligibility criteria, and step-by-step application guide for 17,000+ posts."
          className="w-full min-h-[96px] rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 outline-none text-slate-700 focus:bg-white focus:border-[#135BEC] focus:ring-4 focus:ring-blue-100 transition text-sm"
        />
      </div>
    </div>
  );
}
