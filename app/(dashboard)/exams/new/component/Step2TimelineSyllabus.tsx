import React from "react";
import Link from "next/link";
import ExamMilestonesGrid from "./ExamMilestonesGrid";
import SmartNotificationBanner from "./SmartNotificationBanner";
import SyllabusDocumentsCard from "./SyllabusDocumentsCard";
import PreviousYearPapersCard from "./PreviousYearPapersCard";

export default function Step2TimelineSyllabus() {
  return (
    <div className="space-y-6 pb-8">
      <ExamMilestonesGrid />
      <SmartNotificationBanner />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <SyllabusDocumentsCard />
        <PreviousYearPapersCard />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-end">
        <Link
          href="/exams/new"
          className="h-11 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 font-extrabold inline-flex items-center justify-center hover:bg-slate-50"
        >
          Back to Step 1
        </Link>
        <Link
          href="/exams/new/step-3"
          className="h-11 px-5 rounded-xl bg-[#135BEC] text-white font-extrabold inline-flex items-center justify-center shadow-[0_10px_15px_-3px_rgba(19,91,236,0.2)] hover:opacity-95"
        >
          Next: Fees & Links
        </Link>
      </div>
    </div>
  );
}
