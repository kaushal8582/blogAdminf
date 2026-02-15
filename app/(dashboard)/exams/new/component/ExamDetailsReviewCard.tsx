import React from "react";
import { FileText } from "lucide-react";
import Card from "./Card";
import SectionHeader from "./SectionHeader";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-extrabold tracking-widest text-slate-400">{label}</p>
      <p className="mt-2 font-extrabold text-slate-900 text-sm sm:text-base">{value}</p>
    </div>
  );
}

export default function ExamDetailsReviewCard() {
  return (
    <Card className="overflow-hidden">
      <SectionHeader
        icon={<FileText size={18} />}
        title="Exam Details"
        action={
          <button type="button" className="text-[#135BEC] font-extrabold text-[13px]">
            Edit Section
          </button>
        }
      />
      <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <Row label="EXAM NAME" value="SSC Combined Graduate Level (CGL) 2024" />
        <Row label="DEPARTMENT" value="Staff Selection Commission" />
        <Row label="TOTAL VACANCIES" value="17,727 Posts" />
        <Row label="JOB CATEGORY" value="Central Government Job" />
      </div>
    </Card>
  );
}
