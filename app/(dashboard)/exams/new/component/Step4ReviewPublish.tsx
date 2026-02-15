import React from "react";
import ReviewHeader from "./ReviewHeader";
import ExamDetailsReviewCard from "./ExamDetailsReviewCard";
import ImportantDatesReviewCard from "./ImportantDatesReviewCard";
import ApplicationFeesReviewCard from "./ApplicationFeesReviewCard";
import FinalChecklistCard from "./FinalChecklistCard";
import QuickCheckCard from "./QuickCheckCard";

export default function Step4ReviewPublish() {
  return (
    <div className="pb-8">
      <ReviewHeader />

      <div className="py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
          <div className="lg:col-span-8 space-y-4 sm:space-y-6">
            <ExamDetailsReviewCard />
            <ImportantDatesReviewCard />
            <ApplicationFeesReviewCard />
          </div>

          <div className="lg:col-span-4 space-y-4 sm:space-y-6">
            <FinalChecklistCard />
            <QuickCheckCard />
          </div>
        </div>
      </div>
    </div>
  );
}
