import React from "react";
import { BellRing } from "lucide-react";

export default function SmartNotificationBanner() {
  return (
    <div className="rounded-2xl bg-[#135BEC] text-white px-4 sm:px-6 py-4 sm:py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 shadow-[0_20px_30px_-20px_rgba(19,91,236,0.6)]">
      <div className="flex items-start gap-4">
        <div className="h-11 w-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
          <BellRing size={18} />
        </div>
        <div className="min-w-0">
          <p className="font-extrabold text-base sm:text-[18px]">Smart Notification Engine</p>
          <p className="text-white/85 text-[13px] mt-0.5">
            Automate Exam Alerts. Enable Push & Email notifications for these milestones.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
        <div className="h-11 px-4 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between gap-3">
          <span className="text-[13px] font-bold">Active</span>
          <div className="h-6 w-10 rounded-full bg-white/30 relative">
            <div className="h-5 w-5 rounded-full bg-white absolute top-0.5 left-0.5" />
          </div>
        </div>

        <button
          type="button"
          className="h-11 px-5 rounded-2xl bg-white text-[#135BEC] font-extrabold"
        >
          Configure Alerts
        </button>
      </div>
    </div>
  );
}
