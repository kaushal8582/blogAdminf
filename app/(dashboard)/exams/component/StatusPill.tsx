import React from "react";
import type { ExamStatus } from "./types";

export default function StatusPill({ status }: { status: ExamStatus }) {
  const styles =
    status === "UPCOMING"
      ? "bg-blue-50 text-[#135BEC]"
      : status === "ONGOING"
        ? "bg-green-50 text-green-700"
        : "bg-slate-100 text-slate-700";

  return (
    <span className={`px-3 py-1 rounded-full text-[11px] sm:text-[12px] font-extrabold ${styles}`}>
      {status}
    </span>
  );
}
