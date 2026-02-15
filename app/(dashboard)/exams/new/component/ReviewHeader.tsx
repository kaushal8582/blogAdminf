import React from "react";
import { Eye } from "lucide-react";

export default function ReviewHeader() {
  return (
    <div className="pt-4 sm:pt-6">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div>
          <h1 className="text-[22px] sm:text-[30px] font-extrabold text-slate-900">
            Review & Publish Exam
          </h1>
          <p className="text-slate-600 mt-1 text-sm sm:text-base">
            Step 4 of 4: Final verification before going live
          </p>
        </div>

        <button
          type="button"
          className="h-11 px-5 rounded-xl border border-slate-200 bg-white font-extrabold text-slate-800 inline-flex items-center gap-2 hover:bg-slate-50 w-full sm:w-auto justify-center"
        >
          <Eye size={18} />
          Preview on Website
        </button>
      </div>
    </div>
  );
}
