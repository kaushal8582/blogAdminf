"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getOrganizations } from "@/lib/organizations-api";
import { getLookups } from "@/lib/lookups-api";
import { getJob, updateJob, deleteJob, type CreateJobBody, type Job } from "@/lib/jobs-api";
import JobFormFields from "../../new/component/JobFormFields";

function jobToForm(job: Job): CreateJobBody & { importantDates?: Array<{ label: string; date: string; order?: number }>; links?: Array<{ label: string; url: string; order?: number }> } {
  return {
    title: job.title,
    organization: typeof job.organization === "object" && job.organization ? job.organization._id : String(job.organization),
    jobCategory: job.jobCategory,
    employmentType: job.employmentType,
    location: job.location ?? "",
    description: job.description ?? "",
    status: job.status,
    totalVacancies: job.totalVacancies ?? null,
    applicationDeadline: job.applicationDeadline ? new Date(job.applicationDeadline).toISOString() : null,
    feeStructure: job.feeStructure ?? {},
    importantDates: job.importantDates?.map((d) => ({ label: d.label, date: typeof d.date === "string" ? d.date : new Date(d.date).toISOString(), order: d.order })) ?? [],
    links: job.links ?? [],
  };
}

export default function AdminEditJobPage() {
  const router = useRouter();
  const params = useParams();
  const queryClient = useQueryClient();
  const id = params?.id as string;

  const [form, setForm] = useState<CreateJobBody & { importantDates?: Array<{ label: string; date: string; order?: number }>; links?: Array<{ label: string; url: string; order?: number }> } | null>(null);

  const { data: job, isLoading: jobLoading, isError: jobError } = useQuery({
    queryKey: ["job", id],
    queryFn: () => getJob(id),
    enabled: !!id,
  });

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

  useEffect(() => {
    if (job) setForm(jobToForm(job));
  }, [job]);

  const updateMutation = useMutation({
    mutationFn: (body: CreateJobBody) => updateJob(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["job", id] });
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteJob(id),
    onSuccess: () => {
      router.push("/jobs");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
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
    updateMutation.mutate(body);
  };

  const handleDelete = () => {
    if (typeof window !== "undefined" && window.confirm("Delete this job? This cannot be undone.")) {
      deleteMutation.mutate();
    }
  };

  if (jobLoading || !form) {
    return <div className="p-6 text-slate-500">Loading job…</div>;
  }
  if (jobError || !job) {
    return (
      <div className="p-6">
        <p className="text-red-600">Job not found.</p>
        <Link href="/jobs" className="mt-2 inline-block text-[#135BEC] font-semibold hover:underline">← Back to Jobs</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="min-w-0">
          <Link href="/jobs" className="text-[#135BEC] font-semibold text-sm hover:underline">
            ← Jobs
          </Link>
          <h1 className="mt-1 text-[20px] sm:text-[24px] font-extrabold text-slate-900">
            Edit Job: {job.title}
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

        {(updateMutation.isError || deleteMutation.isError) && (
          <p className="text-red-600 text-sm">
            {((updateMutation.error || deleteMutation.error) as Error)?.message ?? "Something went wrong."}
          </p>
        )}

        <div className="flex gap-3 flex-wrap">
          <Link
            href="/jobs"
            className="h-11 px-5 rounded-xl border border-slate-200 font-semibold text-slate-700 inline-flex items-center hover:bg-slate-50"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={updateMutation.isPending || !form.title || !form.organization || !form.jobCategory || !form.employmentType}
            className="h-11 px-5 rounded-xl bg-[#135BEC] text-white font-semibold hover:opacity-95 disabled:opacity-70"
          >
            {updateMutation.isPending ? "Saving…" : "Update Job"}
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
            className="h-11 px-5 rounded-xl border border-red-200 text-red-600 font-semibold hover:bg-red-50 disabled:opacity-70"
          >
            {deleteMutation.isPending ? "Deleting…" : "Delete Job"}
          </button>
        </div>
      </form>
    </div>
  );
}
