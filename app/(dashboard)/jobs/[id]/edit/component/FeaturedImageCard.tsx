import React from "react";

export default function FeaturedImageCard() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="p-4 sm:p-5">
        <p className="text-[11px] font-extrabold tracking-[1.4px] uppercase text-slate-400">
          Featured Image Preview
        </p>
      </div>

      <div className="h-[120px] bg-gradient-to-r from-slate-200 to-slate-300 relative">
        <div className="absolute inset-0 flex items-end">
          <div className="m-4 px-3 py-2 rounded-xl bg-black/40 text-white text-[12px] font-semibold">
            notification-banner-v2.jpg
          </div>
        </div>
      </div>
    </div>
  );
}
