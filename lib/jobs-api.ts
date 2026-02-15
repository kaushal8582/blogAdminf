import { api } from "./api";

export type JobStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type JobOrganization = {
  _id: string;
  name: string;
  shortName?: string;
  slug?: string;
  logoUrl?: string;
  website?: string;
};

export type Job = {
  _id: string;
  slug: string;
  title: string;
  organization: JobOrganization | string;
  jobCategory: string;
  totalVacancies?: number | null;
  employmentType: string;
  location?: string;
  description?: string;
  vacancies?: Array<{ postName: string; department?: string; gradePay?: string; order?: number }>;
  importantDates?: Array<{ label: string; date: string; order?: number }>;
  links?: Array<{ label: string; url: string; order?: number }>;
  feeStructure?: {
    genObcEws?: string;
    scStPh?: string;
    female?: string;
    paymentMethods?: string;
  };
  status: JobStatus;
  publishedAt?: string | null;
  featuredImageUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string[];
  applicationDeadline?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

export type JobsListParams = {
  search?: string;
  status?: string;
  organization?: string;
  jobCategory?: string;
  employmentType?: string;
  page?: number;
  limit?: number;
};

export type JobsListResponse = {
  data: Job[];
  total: number;
  page: number;
  limit: number;
};

type OneResponse = { data: Job };

export function buildJobsQuery(params: JobsListParams): string {
  const sp = new URLSearchParams();
  if (params.search) sp.set("search", params.search);
  if (params.status) sp.set("status", params.status);
  if (params.organization) sp.set("organization", params.organization);
  if (params.jobCategory) sp.set("jobCategory", params.jobCategory);
  if (params.employmentType) sp.set("employmentType", params.employmentType);
  if (params.page != null) sp.set("page", String(params.page));
  if (params.limit != null) sp.set("limit", String(params.limit));
  const q = sp.toString();
  return q ? `?${q}` : "";
}

export async function getJobs(params: JobsListParams = {}): Promise<JobsListResponse> {
  const query = buildJobsQuery(params);
  return api<JobsListResponse>(`/jobs${query}`);
}

export async function getJob(id: string): Promise<Job> {
  const res = await api<OneResponse>(`/jobs/${id}`);
  return res.data;
}

export async function getJobBySlug(slug: string): Promise<Job> {
  const res = await api<OneResponse>(`/jobs/slug/${encodeURIComponent(slug)}`);
  return res.data;
}

export type CreateJobBody = Partial<Omit<Job, "_id" | "slug" | "createdAt" | "updatedAt">> & {
  title: string;
  organization: string;
  jobCategory: string;
  employmentType: string;
};

export async function createJob(body: CreateJobBody): Promise<Job> {
  const res = await api<OneResponse>("/jobs", {
    method: "POST",
    body: JSON.stringify(body),
  });
  return res.data;
}

export type UpdateJobBody = Partial<CreateJobBody>;

export async function updateJob(id: string, body: UpdateJobBody): Promise<Job> {
  const res = await api<OneResponse>(`/jobs/${id}`, {
    method: "PATCH",
    body: JSON.stringify(body),
  });
  return res.data;
}

export async function deleteJob(id: string): Promise<void> {
  await api(`/jobs/${id}`, { method: "DELETE" });
}
