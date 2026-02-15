import { api } from "./api";

export type Organization = {
  _id: string;
  name: string;
  slug: string;
  shortName?: string;
  logoUrl?: string;
  website?: string;
  createdAt?: string;
  updatedAt?: string;
};

type ListResponse = { data: Organization[] };
type OneResponse = { data: Organization };

export async function getOrganizations(search?: string): Promise<Organization[]> {
  const q = search ? `?search=${encodeURIComponent(search)}` : "";
  const res = await api<ListResponse>(`/organizations${q}`);
  return res.data;
}

export async function getOrganization(id: string): Promise<Organization> {
  const res = await api<OneResponse>(`/organizations/${id}`);
  return res.data;
}

export type CreateOrganizationBody = {
  name: string;
  shortName?: string;
  slug?: string;
  logoUrl?: string;
  website?: string;
};

export async function createOrganization(body: CreateOrganizationBody): Promise<Organization> {
  const res = await api<OneResponse>("/organizations", {
    method: "POST",
    body: JSON.stringify(body),
  });
  return res.data;
}

export type UpdateOrganizationBody = Partial<CreateOrganizationBody>;

export async function updateOrganization(
  id: string,
  body: UpdateOrganizationBody
): Promise<Organization> {
  const res = await api<OneResponse>(`/organizations/${id}`, {
    method: "PATCH",
    body: JSON.stringify(body),
  });
  return res.data;
}

export async function deleteOrganization(id: string): Promise<void> {
  await api(`/organizations/${id}`, { method: "DELETE" });
}
