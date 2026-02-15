import { api } from "./api";

export type LookupType = "jobCategory" | "examType" | "employmentType";

export type Lookup = {
  _id: string;
  type: LookupType;
  label: string;
  value?: string;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
};

type ListResponse = { data: Lookup[] };
type OneResponse = { data: Lookup };

export async function getLookups(type: LookupType): Promise<Lookup[]> {
  const res = await api<ListResponse>(`/lookups?type=${encodeURIComponent(type)}`);
  return res.data;
}

export type CreateLookupBody = {
  type: LookupType;
  label: string;
  value?: string;
  order?: number;
};

export async function createLookup(body: CreateLookupBody): Promise<Lookup> {
  const res = await api<OneResponse>("/lookups", {
    method: "POST",
    body: JSON.stringify(body),
  });
  return res.data;
}

export type UpdateLookupBody = {
  label?: string;
  value?: string;
  order?: number;
};

export async function updateLookup(id: string, body: UpdateLookupBody): Promise<Lookup> {
  const res = await api<OneResponse>(`/lookups/${id}`, {
    method: "PATCH",
    body: JSON.stringify(body),
  });
  return res.data;
}

export async function deleteLookup(id: string): Promise<void> {
  await api(`/lookups/${id}`, { method: "DELETE" });
}
