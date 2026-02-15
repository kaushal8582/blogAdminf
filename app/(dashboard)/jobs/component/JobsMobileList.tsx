import React from "react";
import JobCard from "./JobCard";
import type { JobRowData } from "./types";

export default function JobsMobileList({ rows, onDelete }: { rows: JobRowData[]; onDelete?: (id: string) => void }) {
  return (
    <div className="space-y-4 lg:hidden">
      {rows.map((r) => (
        <JobCard key={r.id} row={r} onDelete={onDelete} />
      ))}
    </div>
  );
}
