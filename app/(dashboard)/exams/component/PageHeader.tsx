import React from "react";

export default function PageHeader() {
  return (
    <div className="pt-4 sm:pt-6">
      <h1 className="text-[22px] sm:text-[30px] font-extrabold text-slate-900">
        Exams Management
      </h1>
      <p className="mt-1 text-slate-600 text-sm sm:text-base">
        Manage and track all government competitive examinations across India.
      </p>
    </div>
  );
}
