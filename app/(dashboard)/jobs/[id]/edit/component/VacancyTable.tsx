import React from "react";
import type { VacancyRow } from "./types";

export default function VacancyTable({ rows }: { rows: VacancyRow[] }) {
  return (
    <div className="mt-3 border border-slate-200 rounded-2xl overflow-hidden bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-[640px] w-full">
          <thead className="bg-slate-50">
            <tr className="text-[11px] font-extrabold tracking-[1.4px] uppercase text-slate-500">
              <th className="text-left px-4 sm:px-5 py-3">Post Name</th>
              <th className="text-left px-4 sm:px-5 py-3">Department</th>
              <th className="text-left px-4 sm:px-5 py-3">Grade Pay</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-slate-100">
                <td className="px-4 sm:px-5 py-3 text-slate-800 font-semibold text-sm sm:text-base">{r.postName}</td>
                <td className="px-4 sm:px-5 py-3 text-slate-600 text-sm">{r.department}</td>
                <td className="px-4 sm:px-5 py-3 text-slate-600 text-sm">{r.gradePay}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
