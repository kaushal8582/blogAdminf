import React from "react";
import Link from "next/link";

export default function Breadcrumb() {
  return (
    <div className="text-[12px] text-slate-400 font-semibold">
      <Link href="/" className="hover:text-slate-600 transition">Dashboard</Link>
      <span className="mx-1">/</span>
      <Link href="/jobs" className="hover:text-slate-600 transition">Jobs</Link>
      <span className="mx-1">/</span>
      <span className="text-slate-600">Create New</span>
    </div>
  );
}
