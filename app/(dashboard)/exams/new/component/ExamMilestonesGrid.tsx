import React from "react";
import { CalendarDays } from "lucide-react";
import Card from "./Card";
import SectionHeader from "./SectionHeader";
import MilestoneCard from "./MilestoneCard";

export default function ExamMilestonesGrid() {
  return (
    <Card className="overflow-hidden">
      <SectionHeader icon={<CalendarDays size={18} />} title="Exam Milestones" />
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          <MilestoneCard title="Application Start" date="01/02/2024" time="10:00 AM" />
          <MilestoneCard title="Application End" date="21/02/2024" time="06:00 PM" />
          <MilestoneCard title="Exam Date" date="26/05/2024" time="09:30 AM" active />
          <MilestoneCard title="Result Date" date="TBD" time="--:--" />
        </div>
      </div>
    </Card>
  );
}
