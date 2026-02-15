"use client";

import React from "react";
import OrganizationsSection from "./component/OrganizationsSection";
import LookupSection from "./component/LookupSection";

export default function UtilsPage() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="pt-4 sm:pt-6">
        <h1 className="text-[22px] sm:text-[30px] font-extrabold text-slate-900">
          Utils &amp; Settings
        </h1>
        <p className="mt-1 text-slate-600 text-sm sm:text-base">
          Manage organizations (conducting bodies) and reference data for job categories, exam types, and employment types.
        </p>
      </div>

      <OrganizationsSection />
      <LookupSection type="jobCategory" />
      <LookupSection type="examType" />
      <LookupSection type="employmentType" />
    </div>
  );
}
