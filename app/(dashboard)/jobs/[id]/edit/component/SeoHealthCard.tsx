import React, { useMemo } from "react";
import type { SeoCheck } from "./types";

function Ring({ value }: { value: number }) {
  const deg = Math.max(0, Math.min(100, value)) * 3.6;
  return (
    <div
      className="h-16 w-16 rounded-full flex items-center justify-center shrink-0"
      style={{
        background: `conic-gradient(#135BEC ${deg}deg, #E2E8F0 0deg)`,
      }}
    >
      <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center font-extrabold text-slate-900 text-sm">
        {value}
      </div>
    </div>
  );
}

export default function SeoHealthCard() {
  const checks = useMemo<SeoCheck[]>(
    () => [
      { id: "1", label: "Focus Keyword found", ok: true },
      { id: "2", label: "Slug is descriptive", ok: true },
      { id: "3", label: "Description too short", ok: false },
    ],
    []
  );

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <p className="font-extrabold text-slate-900 text-sm sm:text-base">SEO Health</p>
        <button type="button" className="text-[#135BEC] font-extrabold text-[12px] hover:underline">
          Details
        </button>
      </div>

      <div className="mt-4 flex items-center gap-4">
        <Ring value={82} />
        <div className="space-y-2 text-[12px] min-w-0">
          {checks.map((c) => (
            <div key={c.id} className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full shrink-0 ${c.ok ? "bg-green-500" : "bg-orange-500"}`} />
              <span className="text-slate-600">{c.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
