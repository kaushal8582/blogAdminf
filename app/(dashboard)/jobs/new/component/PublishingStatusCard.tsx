import React, { useMemo } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import type { PublishCheck } from "./types";

export default function PublishingStatusCard() {
  const checks = useMemo<PublishCheck[]>(
    () => [
      { id: "1", label: "General info added", ok: true },
      { id: "2", label: "Fee structure defined", ok: true },
      { id: "3", label: "Syllabus PDF missing", ok: false },
    ],
    []
  );

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 sm:p-5">
      <p className="text-[12px] font-extrabold tracking-[1.6px] uppercase text-[#135BEC]">
        Publishing Status
      </p>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-slate-700 font-semibold text-sm sm:text-base">Completeness</p>
        <p className="text-[#135BEC] font-extrabold">85%</p>
      </div>

      <div className="mt-3 h-2 rounded-full bg-blue-100 overflow-hidden">
        <div className="h-full w-[85%] bg-[#135BEC] rounded-full" />
      </div>

      <div className="mt-4 space-y-2">
        {checks.map((c) => (
          <div key={c.id} className="flex items-center gap-2 text-[13px]">
            {c.ok ? (
              <CheckCircle2 size={16} className="text-green-600 shrink-0" />
            ) : (
              <AlertCircle size={16} className="text-orange-600 shrink-0" />
            )}
            <span className={c.ok ? "text-slate-700" : "text-orange-700 font-semibold"}>
              {c.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
