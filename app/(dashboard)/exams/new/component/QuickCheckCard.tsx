import React from "react";

export default function QuickCheckCard() {
  return (
    <div className="rounded-2xl bg-[#135BEC] text-white p-4 sm:p-6 shadow-[0_20px_30px_-20px_rgba(19,91,236,0.6)]">
      <p className="font-extrabold text-base sm:text-[18px]">Need a quick check?</p>
      <p className="text-white/85 text-[13px] mt-1">
        Send a draft preview link to the review team for final confirmation.
      </p>

      <button
        type="button"
        className="mt-5 w-full h-11 rounded-2xl bg-white/20 hover:bg-white/25 border border-white/20 font-extrabold"
      >
        Share Draft Link
      </button>
    </div>
  );
}
