import React from "react";
import { CalendarDays } from "lucide-react";
import Card from "./Card";
import SectionHeader from "./SectionHeader";

function DateBox({
  title,
  value,
  tone,
}: {
  title: string;
  value: string;
  tone: "blue" | "red";
}) {
  const cls =
    tone === "blue"
      ? "bg-blue-50 border-blue-100"
      : "bg-red-50 border-red-100";

  return (
    <div className={`rounded-2xl border ${cls} p-4 sm:p-5`}>
      <p className="text-[11px] font-extrabold tracking-widest text-slate-500">{title}</p>
      <p className="mt-2 font-extrabold text-slate-900 text-sm sm:text-base">{value}</p>
    </div>
  );
}

export default function ImportantDatesReviewCard() {
  return (
    <Card className="overflow-hidden">
      <SectionHeader
        icon={<CalendarDays size={18} />}
        title="Important Dates"
        action={
          <button type="button" className="text-[#135BEC] font-extrabold text-[13px]">
            Edit Section
          </button>
        }
      />

      <div className="p-4 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DateBox title="START DATE" value="24 Jun 2024" tone="blue" />
          <DateBox title="LAST DATE" value="27 Jul 2024" tone="red" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-[11px] font-extrabold tracking-widest text-slate-400">
              TIER 1 EXAM DATE
            </p>
            <p className="mt-2 font-extrabold text-slate-900">September - October 2024</p>
          </div>
          <div>
            <p className="text-[11px] font-extrabold tracking-widest text-slate-400">
              RESULT DATE
            </p>
            <p className="mt-2 font-extrabold text-slate-900">TBD</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
