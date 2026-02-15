import React from "react";
import Link from "next/link";
import { Info } from "lucide-react";
import Card from "./Card";
import SectionHeader from "./SectionHeader";
import TextField from "./TextField";
import SelectField from "./SelectField";

export default function Step1BasicInfo() {
  return (
    <div className="space-y-6 pb-8">
      <Card className="overflow-hidden">
        <SectionHeader icon={<Info size={18} />} title="Basic Information" />

        <div className="p-4 sm:p-6 space-y-4">
          <TextField
            label="Exam Name / Title"
            placeholder="e.g. SSC CGL 2024, UPSC Civil Services Prelims"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SelectField
              label="Conducting Body"
              value="Select body"
              options={["SSC", "UPSC", "RRB", "IBPS", "State PSC"]}
            />
            <SelectField
              label="Job Category"
              value="Central Government"
              options={["Central Government", "State Government", "PSU", "Banking", "Railway"]}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextField label="Total Vacancies" placeholder="e.g. 17727" />
            <SelectField
              label="Exam Type"
              value="National"
              options={["National", "State", "Regional"]}
            />
          </div>

          <TextField label="Location / Region" placeholder="e.g. All India, State-wise" />
        </div>
      </Card>

      <div className="flex flex-col sm:flex-row gap-3 justify-end">
        <Link
          href="/exams"
          className="h-11 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 font-extrabold inline-flex items-center justify-center hover:bg-slate-50"
        >
          Cancel
        </Link>
        <Link
          href="/exams/new/step-2"
          className="h-11 px-5 rounded-xl bg-[#135BEC] text-white font-extrabold inline-flex items-center justify-center shadow-[0_10px_15px_-3px_rgba(19,91,236,0.2)] hover:opacity-95"
        >
          Next: Timeline & Syllabus
        </Link>
      </div>
    </div>
  );
}
