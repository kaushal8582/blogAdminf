import React from "react";
import JobRow from "./JobRow";
import type { JobRowData } from "./types";

export default function JobsTable({ rows, onDelete }: { rows: JobRowData[]; onDelete?: (id: string) => void }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden hidden lg:block">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead className="bg-slate-50">
            <tr className="text-[12px] tracking-[1.4px] uppercase text-slate-500 font-extrabold">
              <th className="text-left py-4 px-4 sm:px-6">Job Title & Organization</th>
              <th className="text-left py-4 px-4 sm:px-6">Category</th>
              <th className="text-left py-4 px-4 sm:px-6">Posted Date</th>
              <th className="text-left py-4 px-4 sm:px-6">Deadline</th>
              <th className="text-left py-4 px-4 sm:px-6">Status</th>
              <th className="text-right py-4 px-4 sm:px-6">Actions</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((r) => (
              <JobRow key={r.id} row={r} onDelete={onDelete} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
