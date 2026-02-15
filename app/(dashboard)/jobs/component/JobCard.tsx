import React from "react";
import Link from "next/link";
import { Eye, Pencil, Trash2 } from "lucide-react";
import StatusPill from "./StatusPill";
import type { JobRowData } from "./types";

export default function JobCard({ row, onDelete }: { row: JobRowData; onDelete?: (id: string) => void }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="font-extrabold text-slate-900 text-sm sm:text-base">{row.title}</p>
          <p className="text-[13px] text-slate-500 mt-1">{row.org}</p>
        </div>
        <StatusPill status={row.status} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-[13px]">
        <div>
          <p className="text-slate-400 font-bold uppercase tracking-wide text-[11px]">Category</p>
          <p className="mt-1 text-slate-700 font-semibold">{row.category}</p>
        </div>
        <div>
          <p className="text-slate-400 font-bold uppercase tracking-wide text-[11px]">Posted</p>
          <p className="mt-1 text-slate-700 font-semibold">{row.postedDate}</p>
        </div>
        <div className="col-span-2">
          <p className="text-slate-400 font-bold uppercase tracking-wide text-[11px]">Deadline</p>
          <p
            className={[
              "mt-1 font-semibold",
              row.deadlineTone === "danger" ? "text-red-500" : "text-slate-700",
            ].join(" ")}
          >
            {row.deadline}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-end gap-2 sm:gap-4 text-slate-500">
        <Link
          href={`/jobs/${row.id}/edit`}
          className="h-10 w-10 rounded-xl border border-slate-200 hover:bg-slate-50 flex items-center justify-center"
          aria-label="Edit"
        >
          <Pencil size={18} />
        </Link>
        <button
          type="button"
          className="h-10 w-10 rounded-xl border border-slate-200 hover:bg-slate-50 flex items-center justify-center"
          aria-label="View"
        >
          <Eye size={18} />
        </button>
        <button
          type="button"
          onClick={() => onDelete?.(row.id)}
          className="h-10 w-10 rounded-xl border border-slate-200 hover:bg-red-50 text-red-600 flex items-center justify-center"
          aria-label="Delete"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
