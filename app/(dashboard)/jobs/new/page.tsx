"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getOrganizations } from "@/lib/organizations-api";
import { getLookups } from "@/lib/lookups-api";
import { createJob, type CreateJobBody } from "@/lib/jobs-api";
import JobFormFields from "./component/JobFormFields";

const defaultForm: CreateJobBody & { importantDates?: Array<{ label: string; date: string; order?: number }>; links?: Array<{ label: string; url: string; order?: number }> } = {
  title: "",
  organization: "",
  jobCategory: "",
  employmentType: "",
  location: "",
  description: "",
  status: "DRAFT",
  totalVacancies: null,
  applicationDeadline: null,
  feeStructure: {},
  importantDates: [],
  links: [],
};

export default function AdminCreateJobPage() {
  const router = useRouter();
  const [form, setForm] = useState(defaultForm);

  const { data: organizations = [] } = useQuery({
    queryKey: ["organizations"],
    queryFn: () => getOrganizations(),
  });

  const { data: jobCategories = [] } = useQuery({
    queryKey: ["lookups", "jobCategory"],
    queryFn: () => getLookups("jobCategory"),
  });

  const { data: employmentTypes = [] } = useQuery({
    queryKey: ["lookups", "employmentType"],
    queryFn: () => getLookups("employmentType"),
  });

  const createMutation = useMutation({
    mutationFn: createJob,
    onSuccess: (job) => {
      router.push(`/jobs/${job._id}/edit`);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body: CreateJobBody = {
      title: form.title,
      organization: form.organization,
      jobCategory: form.jobCategory,
      employmentType: form.employmentType,
      status: form.status || "DRAFT",
      location: form.location || undefined,
      description: form.description || undefined,
      totalVacancies: form.totalVacancies ?? undefined,
      applicationDeadline: form.applicationDeadline ? new Date(form.applicationDeadline).toISOString() : undefined,
      feeStructure: form.feeStructure,
      importantDates: form.importantDates?.filter((d) => d.label && d.date).map((d, i) => ({ label: d.label, date: d.date, order: i })),
      links: form.links?.filter((l) => l.label && l.url).map((l, i) => ({ label: l.label, url: l.url, order: i })),
    };
    createMutation.mutate(body);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="min-w-0">
          <Link href="/jobs" className="text-[#135BEC] font-semibold text-sm hover:underline">
            ← Jobs
          </Link>
          <h1 className="mt-1 text-[20px] sm:text-[24px] font-extrabold text-slate-900">
            Create New Job Posting
          </h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <JobFormFields
          form={form}
          setForm={setForm}
          organizations={organizations}
          jobCategories={jobCategories}
          employmentTypes={employmentTypes}
        />

        {createMutation.isError && (
          <p className="text-red-600 text-sm">{(createMutation.error as { message?: string })?.message ?? "Failed to create job."}</p>
        )}

        <div className="flex gap-3">
          <Link
            href="/jobs"
            className="h-11 px-5 rounded-xl border border-slate-200 font-semibold text-slate-700 inline-flex items-center hover:bg-slate-50"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={createMutation.isPending || !form.title || !form.organization || !form.jobCategory || !form.employmentType}
            className="h-11 px-5 rounded-xl bg-[#135BEC] text-white font-semibold hover:opacity-95 disabled:opacity-70"
          >
            {createMutation.isPending ? "Creating…" : "Create Job"}
          </button>
        </div>
      </form>
    </div>
  );
}
