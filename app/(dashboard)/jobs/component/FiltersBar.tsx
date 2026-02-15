"use client";

import React from "react";
import { RotateCcw } from "lucide-react";
import SearchField from "./SearchField";
import SelectField from "./SelectField";

type Org = { _id: string; name: string; shortName?: string };

export default function FiltersBar({
  search,
  onSearchChange,
  status,
  onStatusChange,
  organization,
  onOrganizationChange,
  jobCategory,
  onJobCategoryChange,
  organizations,
  categories,
  onReset,
}: {
  search: string;
  onSearchChange: (v: string) => void;
  status: string;
  onStatusChange: (v: string) => void;
  organization: string;
  onOrganizationChange: (v: string) => void;
  jobCategory: string;
  onJobCategoryChange: (v: string) => void;
  organizations: Org[];
  categories: string[];
  onReset: () => void;
}) {
  const statusOptions = [{ value: "", label: "All Statuses" }, { value: "DRAFT", label: "Draft" }, { value: "PUBLISHED", label: "Published" }, { value: "ARCHIVED", label: "Archived" }];
  const categoryOptions = [{ value: "", label: "All Categories" }, ...categories.map((c) => ({ value: c, label: c }))];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
        <div className="lg:col-span-4">
          <SearchField value={search} onChange={onSearchChange} />
        </div>

        <div className="lg:col-span-2">
          <SelectField
            label="Status"
            value={status}
            options={statusOptions}
            onChange={onStatusChange}
          />
        </div>

        <div className="lg:col-span-2">
          <SelectField
            label="Category"
            value={jobCategory}
            options={categoryOptions}
            onChange={onJobCategoryChange}
          />
        </div>

        <div className="lg:col-span-2">
          <SelectField
            label="Organization"
            value={organization}
            options={[{ value: "", label: "All" }, ...organizations.map((o) => ({ value: o._id, label: o.shortName || o.name }))]}
            onChange={onOrganizationChange}
          />
        </div>

        <div className="lg:col-span-2 flex justify-start lg:justify-end">
          <button
            type="button"
            onClick={onReset}
            className="h-11 px-4 rounded-xl text-[#135BEC] font-extrabold hover:bg-blue-50 transition flex items-center gap-2 w-full lg:w-auto justify-center"
          >
            <RotateCcw size={18} />
            Reset Filters
          </button>
        </div>
      </div>
    </div>
  );
}
