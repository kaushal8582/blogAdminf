import React from "react";
import { FileUp, FileText, Trash2 } from "lucide-react";
import FormSectionShell from "./FormSectionShell";
import IconTitle from "./IconTitle";

export default function OfficialNotificationCard() {
  return (
    <FormSectionShell>
      <IconTitle icon={<FileText size={18} />} title="Official Notification" />

      <div className="mt-5 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center">
        <div className="mx-auto h-12 w-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#135BEC]">
          <FileUp size={20} />
        </div>
        <p className="mt-3 font-extrabold text-slate-900 text-sm sm:text-base">Click or drag PDF to upload</p>
        <p className="mt-1 text-[12px] text-slate-500">Max file size: 10MB (PDF Only)</p>
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-10 w-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-red-600 font-extrabold text-[12px] shrink-0">
            PDF
          </div>
          <div className="min-w-0">
            <p className="text-slate-900 font-extrabold truncate text-sm sm:text-base">ssc_cgl_notification_2024.pdf</p>
            <p className="text-[12px] text-slate-500">2.4 MB · Uploaded</p>
          </div>
        </div>

        <button
          type="button"
          className="h-10 w-10 rounded-xl hover:bg-red-50 text-slate-400 hover:text-red-600 flex items-center justify-center transition shrink-0"
          aria-label="Remove file"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </FormSectionShell>
  );
}
