import React from "react";
import Link from "next/link";

export default function BreadcrumbRow() {
  return (
    <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold text-slate-400">
      <Link href="/" className="hover:text-slate-600 transition">Dashboard</Link>
      <span>›</span>
      <Link href="/jobs" className="hover:text-slate-600 transition">Job Alerts</Link>
      <span>›</span>
      <span className="text-slate-600">Edit Job Post</span>

      <span className="ml-2 px-2 py-0.5 rounded-md bg-orange-100 text-orange-700 font-extrabold text-[11px]">
        DRAFT
      </span>
      <span className="text-slate-300">•</span>
      <span>Last saved 2 mins ago</span>
    </div>
  );
}
