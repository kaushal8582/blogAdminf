import React from "react";
import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react";

export default function BottomActionBar() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <Link
        href="/exams/new/step-3"
        className="h-11 px-4 rounded-xl text-slate-700 font-extrabold inline-flex items-center gap-2 hover:bg-slate-100 w-full sm:w-auto justify-center"
      >
        <ArrowLeft size={18} />
        Back to Step 3
      </Link>

      <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
        <p className="hidden md:block text-[13px] text-slate-500 italic">
          Saved as Draft at 11:24 AM
        </p>

        <button
          type="button"
          className="h-11 px-5 rounded-xl border border-slate-200 bg-white font-extrabold hover:bg-slate-50"
        >
          Schedule for Later
        </button>

        <button
          type="button"
          className="h-11 px-6 rounded-xl bg-[#135BEC] text-white font-extrabold inline-flex items-center justify-center gap-2 shadow-[0_10px_15px_-3px_rgba(19,91,236,0.2),0_4px_6px_-4px_rgba(19,91,236,0.2)] hover:opacity-95"
        >
          <Send size={18} />
          Publish Exam
        </button>
      </div>
    </div>
  );
}
