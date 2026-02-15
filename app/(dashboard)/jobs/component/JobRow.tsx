import React from "react";
import Link from "next/link";
import { Eye, Pencil, Trash2 } from "lucide-react";
import StatusPill from "./StatusPill";
import type { JobRowData } from "./types";

export default function JobRow({ row, onDelete }: { row: JobRowData; onDelete?: (id: string) => void }) {
  return (
    <tr className="border-t border-slate-100 hover:bg-slate-50/50 transition">
      <td className="py-4 px-4 sm:px-6">
        <p className="font-extrabold text-slate-900 text-sm sm:text-base">{row.title}</p>
        <p className="text-[13px] text-slate-500">{row.org}</p>
      </td>

      <td className="py-4 px-4 sm:px-6">
        <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-[12px] font-semibold">
          {row.category}
        </span>
      </td>

      <td className="py-4 px-4 sm:px-6 text-slate-600 font-medium text-sm">{row.postedDate}</td>

      <td className="py-4 px-4 sm:px-6">
        <span
          className={
            row.deadlineTone === "danger" ? "text-red-500 font-semibold" : "text-slate-600 font-medium"
          }
        >
          {row.deadline}
        </span>
      </td>

      <td className="py-4 px-4 sm:px-6">
        <StatusPill status={row.status} />
      </td>

      <td className="py-4 px-4 sm:px-6">
        <div className="flex items-center justify-end gap-2 sm:gap-4 text-slate-400">
          <Link href={`/jobs/${row.id}/edit`} className="p-2 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition" aria-label="Edit">
            <Pencil size={18} />
          </Link>
          <button type="button" className="p-2 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition" aria-label="View">
            <Eye size={18} />
          </button>
          <button
            type="button"
            onClick={() => onDelete?.(row.id)}
            className="p-2 hover:text-red-600 hover:bg-red-50 rounded-xl transition"
            aria-label="Delete"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </td>
    </tr>
  );
}
