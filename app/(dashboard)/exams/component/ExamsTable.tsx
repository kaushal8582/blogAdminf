"use client";
import React, { useMemo } from "react";
import Link from "next/link";
import { Edit3, Clock, XCircle, Eye, Download } from "lucide-react";
import type { ExamRow } from "./types";
import StatusPill from "./StatusPill";

function ActionBtn({
  children,
  href,
  ariaLabel,
}: {
  children: React.ReactNode;
  href?: string;
  ariaLabel: string;
}) {
  const className =
    "h-9 w-9 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-700 transition";
  if (href) {
    return (
      <Link href={href} className={className} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={className} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

export default function ExamsTable() {
  const rows = useMemo<ExamRow[]>(
    () => [
      {
        id: "1",
        name: "UPSC Civil Services 2024",
        ref: "UPSC/CSE/2024-A",
        body: "Union Public Service Commission",
        date: "16/06/2024",
        status: "UPCOMING",
      },
      {
        id: "2",
        name: "SSC CGL Tier-I",
        ref: "SSC/CGL/08-2023",
        body: "Staff Selection Commission",
        date: "12/10/2023",
        status: "ONGOING",
      },
      {
        id: "3",
        name: "RRB NTPC Phase 2",
        ref: "RRB/NTPC/CEN-01",
        body: "Railway Recruitment Board",
        date: "05/09/2023",
        status: "COMPLETED",
      },
      {
        id: "4",
        name: "IBPS Clerk Main Exam",
        ref: "IBPS/CLK-XIII/2024",
        body: "Inst. of Banking Personnel Selection",
        date: "07/10/2024",
        status: "UPCOMING",
      },
      {
        id: "5",
        name: "LIC AAO Prelims",
        ref: "LIC/AAO-24-PRE",
        body: "Life Insurance Corp. of India",
        date: "15/05/2024",
        status: "UPCOMING",
      },
    ],
    []
  );

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-[780px] sm:min-w-[980px] w-full">
          <thead className="bg-slate-50">
            <tr className="text-[11px] sm:text-[12px] font-extrabold text-slate-700">
              <th className="text-left px-4 sm:px-6 py-3 sm:py-4">Exam Name</th>
              <th className="text-left px-4 sm:px-6 py-3 sm:py-4">Conducting Body</th>
              <th className="text-left px-4 sm:px-6 py-3 sm:py-4">Exam Date</th>
              <th className="text-left px-4 sm:px-6 py-3 sm:py-4">Status</th>
              <th className="text-right px-4 sm:px-6 py-3 sm:py-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-slate-100 hover:bg-slate-50/50 transition">
                <td className="px-4 sm:px-6 py-4 sm:py-5">
                  <p className="font-extrabold text-slate-900 text-sm sm:text-base">{r.name}</p>
                  <p className="text-[12px] text-slate-400 mt-0.5">Ref: {r.ref}</p>
                </td>

                <td className="px-4 sm:px-6 py-4 sm:py-5 text-slate-600 text-sm">{r.body}</td>
                <td className="px-4 sm:px-6 py-4 sm:py-5 text-slate-700 font-semibold text-sm">{r.date}</td>

                <td className="px-4 sm:px-6 py-4 sm:py-5">
                  <StatusPill status={r.status} />
                </td>

                <td className="px-4 sm:px-6 py-4 sm:py-5">
                  <div className="flex items-center justify-end gap-1 sm:gap-2">
                    {r.status === "COMPLETED" ? (
                      <>
                        <ActionBtn ariaLabel="View">
                          <Eye size={18} />
                        </ActionBtn>
                        <ActionBtn ariaLabel="Download">
                          <Download size={18} />
                        </ActionBtn>
                      </>
                    ) : (
                      <>
                        <ActionBtn href={`/exams/${r.id}/edit`} ariaLabel="Edit">
                          <Edit3 size={18} />
                        </ActionBtn>
                        <ActionBtn ariaLabel="Schedule">
                          <Clock size={18} />
                        </ActionBtn>
                        <ActionBtn ariaLabel="Cancel">
                          <XCircle size={18} />
                        </ActionBtn>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <p className="text-[12px] sm:text-[13px] text-slate-500">Showing 1 to 5 of 42 exams</p>
      </div>
    </div>
  );
}
