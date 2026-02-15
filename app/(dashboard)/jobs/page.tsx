"use client";

import React, { useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import PageHeader from "./component/PageHeader";
import FiltersBar from "./component/FiltersBar";
import JobsTable from "./component/JobsTable";
import JobsMobileList from "./component/JobsMobileList";
import Pagination from "./component/Pagination";
import FooterLinks from "./component/FooterLinks";
import type { JobRowData } from "./component/types";
import { getJobs, deleteJob } from "@/lib/jobs-api";
import { getOrganizations } from "@/lib/organizations-api";
import { getLookups } from "@/lib/lookups-api";
import type { Job } from "@/lib/jobs-api";

const LIMIT = 10;

function formatDate(s: string | undefined | null): string {
  if (!s) return "—";
  const d = new Date(s);
  return isNaN(d.getTime()) ? "—" : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function statusToDisplay(s: string): JobRowData["status"] {
  if (s === "PUBLISHED") return "Published";
  if (s === "DRAFT") return "Draft";
  if (s === "ARCHIVED") return "Archived";
  return "Draft";
}

function jobToRowData(job: Job): JobRowData {
  const org = typeof job.organization === "object" && job.organization ? job.organization.name : "—";
  const deadline = job.applicationDeadline ? new Date(job.applicationDeadline) : null;
  const now = new Date();
  const deadlineTone = deadline && deadline < now ? "muted" : deadline && (deadline.getTime() - now.getTime()) < 7 * 24 * 60 * 60 * 1000 ? "danger" : undefined;
  return {
    id: job._id,
    title: job.title,
    org,
    category: job.jobCategory || "—",
    postedDate: formatDate(job.createdAt),
    deadline: formatDate(job.applicationDeadline),
    deadlineTone,
    status: statusToDisplay(job.status),
  };
}

export default function AdminManageJobsPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [organization, setOrganization] = useState("");
  const [jobCategory, setJobCategory] = useState("");
  const [page, setPage] = useState(1);

  const { data: jobsData, isLoading, isError, error } = useQuery({
    queryKey: ["jobs", { search, status, organization, jobCategory, page, limit: LIMIT }],
    queryFn: () => getJobs({ search: search || undefined, status: status || undefined, organization: organization || undefined, jobCategory: jobCategory || undefined, page, limit: LIMIT }),
  });

  const { data: organizations = [] } = useQuery({
    queryKey: ["organizations"],
    queryFn: () => getOrganizations(),
  });

  const { data: categories = [] } = useQuery({
    queryKey: ["lookups", "jobCategory"],
    queryFn: () => getLookups("jobCategory"),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteJob,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
    },
  });

  const rows: JobRowData[] = useMemo(() => {
    if (!jobsData?.data) return [];
    return jobsData.data.map(jobToRowData);
  }, [jobsData?.data]);

  const handleDelete = (id: string) => {
    if (typeof window !== "undefined" && window.confirm("Delete this job?")) {
      deleteMutation.mutate(id);
    }
  };

  const total = jobsData?.total ?? 0;

  return (
    <div className="space-y-6">
      <PageHeader />
      <FiltersBar
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={(v) => { setStatus(v); setPage(1); }}
        organization={organization}
        onOrganizationChange={(v) => { setOrganization(v); setPage(1); }}
        jobCategory={jobCategory}
        onJobCategoryChange={(v) => { setJobCategory(v); setPage(1); }}
        organizations={organizations}
        categories={categories.map((c) => c.label)}
        onReset={() => {
          setSearch("");
          setStatus("");
          setOrganization("");
          setJobCategory("");
          setPage(1);
        }}
      />

      {isLoading && <p className="text-slate-500 text-sm">Loading jobs…</p>}
      {isError && <p className="text-red-600 text-sm">{(error as { message?: string })?.message ?? "Failed to load jobs."}</p>}
      {!isLoading && !isError && (
        <>
          <JobsTable rows={rows} onDelete={handleDelete} />
          <JobsMobileList rows={rows} onDelete={handleDelete} />
        </>
      )}

      {!isLoading && total > 0 && (
        <Pagination
          page={page}
          limit={LIMIT}
          total={total}
          onPageChange={setPage}
        />
      )}
      <FooterLinks />
    </div>
  );
}
