import React from "react";
import type { JobStatus } from "./types";

export default function StatusPill({ status }: { status: JobStatus }) {
  const styles =
    status === "Published"
      ? "bg-green-100 text-green-700"
      : status === "Draft"
        ? "bg-orange-100 text-orange-700"
        : "bg-slate-100 text-slate-700";

  const dot =
    status === "Published" ? "bg-green-500" : status === "Draft" ? "bg-orange-500" : "bg-slate-400";

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[12px] font-bold ${styles}`}>
      <span className={`h-2 w-2 rounded-full shrink-0 ${dot}`} />
      {status}
    </span>
  );
}
