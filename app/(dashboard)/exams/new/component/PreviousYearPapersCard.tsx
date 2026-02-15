import React from "react";
import { FileText, Link2, Search } from "lucide-react";
import Card from "./Card";
import SectionHeader from "./SectionHeader";

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-3 py-1 rounded-full bg-blue-50 text-[#135BEC] text-[12px] font-extrabold">
      {children}
    </span>
  );
}

function PaperRow({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
          <FileText size={18} className="text-slate-500" />
        </div>
        <div className="min-w-0">
          <p className="font-extrabold text-slate-900 text-sm">{title}</p>
          <p className="text-[12px] text-slate-500">{meta}</p>
        </div>
      </div>

      <button
        type="button"
        className="h-9 w-9 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-500 shrink-0"
        aria-label="Link"
      >
        <Link2 size={18} />
      </button>
    </div>
  );
}

export default function PreviousYearPapersCard() {
  return (
    <Card className="overflow-hidden">
      <SectionHeader icon={<FileText size={18} />} title="Previous Year Papers" />

      <div className="p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap gap-2">
          <Chip>GS Paper I ×</Chip>
          <Chip>Mains 2023 ×</Chip>
          <Chip>Prelims 2022 ×</Chip>
        </div>

        <div className="space-y-3">
          <PaperRow title="General Studies - 2023" meta="MAINS • ENGLISH MEDIUM" />
          <PaperRow title="CSAT Paper II - 2022" meta="PRELIMS • BILINGUAL" />
        </div>

        <button
          type="button"
          className="w-full h-12 rounded-2xl border border-blue-200 bg-blue-50 text-[#135BEC] font-extrabold flex items-center justify-center gap-2"
        >
          <Search size={18} />
          Browse Question Bank
        </button>
      </div>
    </Card>
  );
}
