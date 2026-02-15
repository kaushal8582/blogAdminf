import React from "react";
import Link from "next/link";
import { Plus } from "lucide-react";

export default function PageHeader() {
  return (
    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
      <div>
        <h1 className="text-[22px] sm:text-[26px] font-extrabold text-slate-900">Manage Jobs</h1>
        <p className="mt-1 text-slate-500 text-sm sm:text-base">
          Create, update and track status of government job notifications.
        </p>
      </div>

      <Link
        href="/jobs/new"
        className="h-11 px-5 rounded-xl bg-[#135BEC] text-white font-extrabold flex items-center justify-center gap-2 shadow-[0_10px_15px_-3px_rgba(19,91,236,0.20),0_4px_6px_-4px_rgba(19,91,236,0.20)] hover:opacity-95 transition w-full sm:w-auto"
      >
        <Plus size={18} />
        Create New Job
      </Link>
    </div>
  );
}
