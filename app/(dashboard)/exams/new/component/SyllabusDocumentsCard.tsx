import React from "react";
import { FileText, Link2, UploadCloud, Trash2 } from "lucide-react";
import Card from "./Card";
import SectionHeader from "./SectionHeader";

function DocRow({ name, meta }: { name: string; meta: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
      <div className="flex items-center gap-3 min-w-0">
        <div className="h-10 w-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-extrabold text-[12px] shrink-0">
          PDF
        </div>
        <div className="min-w-0">
          <p className="font-extrabold text-slate-900 truncate text-sm">{name}</p>
          <p className="text-[12px] text-slate-500">{meta}</p>
        </div>
      </div>

      <button
        type="button"
        className="h-9 w-9 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-500 shrink-0"
        aria-label="Remove file"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}

export default function SyllabusDocumentsCard() {
  return (
    <Card className="overflow-hidden">
      <SectionHeader
        icon={<FileText size={18} />}
        title="Syllabus Documents"
        action={
          <button type="button" className="text-[#135BEC] font-extrabold text-[13px] inline-flex items-center gap-2">
            <Link2 size={16} /> Link Library
          </button>
        }
      />

      <div className="p-4 sm:p-6 space-y-4">
        <DocRow name="UPSC_Prelims_Syllabus_2024.pdf" meta="1.2 MB • Updated 2 days ago" />

        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                <UploadCloud size={18} className="text-slate-500" />
              </div>
              <div className="min-w-0">
                <p className="font-extrabold text-slate-900 text-sm truncate">Mains_Paper_Detailed.pdf</p>
                <p className="text-[12px] text-slate-500">Uploading...</p>
              </div>
            </div>
            <p className="text-[#135BEC] font-extrabold text-[13px] shrink-0">75%</p>
          </div>

          <div className="mt-3 h-2 rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full w-[75%] bg-[#135BEC]" />
          </div>
        </div>

        <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 h-[120px] sm:h-[140px] flex flex-col items-center justify-center text-center px-6">
          <UploadCloud size={22} className="text-slate-400" />
          <p className="mt-2 font-extrabold text-slate-700 text-sm">Upload Syllabus PDF</p>
          <p className="text-[12px] text-slate-500">Click or drag & drop files here</p>
        </div>
      </div>
    </Card>
  );
}
