"use client";

import React, { useState, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Pencil, Trash2, Upload } from "lucide-react";
import {
  getOrganizations,
  createOrganization,
  updateOrganization,
  deleteOrganization,
  type Organization,
  type CreateOrganizationBody,
} from "@/lib/organizations-api";
import { uploadImage } from "@/lib/upload-api";

export default function OrganizationsSection() {
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Organization | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [form, setForm] = useState<CreateOrganizationBody>({
    name: "",
    shortName: "",
    slug: "",
    logoUrl: "",
    website: "",
  });
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const { data: organizations = [], isLoading, isError, error } = useQuery({
    queryKey: ["organizations"],
    queryFn: () => getOrganizations(),
  });

  const createMutation = useMutation({
    mutationFn: createOrganization,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
      setModalOpen(false);
      setForm({ name: "", shortName: "", slug: "", logoUrl: "", website: "" });
      setMessage({ type: "success", text: "Organization created." });
      setTimeout(() => setMessage(null), 3000);
    },
    onError: (err: { message?: string }) => {
      setMessage({ type: "error", text: err.message || "Failed to create." });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, body }: { id: string; body: CreateOrganizationBody }) =>
      updateOrganization(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
      setModalOpen(false);
      setEditing(null);
      setForm({ name: "", shortName: "", slug: "", logoUrl: "", website: "" });
      setMessage({ type: "success", text: "Organization updated." });
      setTimeout(() => setMessage(null), 3000);
    },
    onError: (err: { message?: string }) => {
      setMessage({ type: "error", text: err.message || "Failed to update." });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteOrganization,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
      setMessage({ type: "success", text: "Organization deleted." });
      setTimeout(() => setMessage(null), 3000);
    },
    onError: (err: { message?: string }) => {
      setMessage({ type: "error", text: err.message || "Failed to delete." });
    },
  });

  const openCreate = () => {
    setEditing(null);
    setForm({ name: "", shortName: "", slug: "", logoUrl: "", website: "" });
    setUploadError(null);
    setModalOpen(true);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    if (!file.type.startsWith("image/")) {
      setUploadError("Please select an image (JPEG, PNG, GIF, WebP).");
      return;
    }
    setUploading(true);
    try {
      const url = await uploadImage(file);
      setForm((f) => ({ ...f, logoUrl: url }));
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      setUploadError((err as Error).message || "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const openEdit = (org: Organization) => {
    setEditing(org);
    setForm({
      name: org.name,
      shortName: org.shortName || "",
      slug: org.slug,
      logoUrl: org.logoUrl || "",
      website: org.website || "",
    });
    setUploadError(null);
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      updateMutation.mutate({ id: editing._id, body: form });
    } else {
      createMutation.mutate(form);
    }
  };

  const handleDelete = (id: string) => {
    if (typeof window !== "undefined" && window.confirm("Delete this organization?")) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-4 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between flex-wrap gap-2">
        <h2 className="text-lg font-extrabold text-slate-900">Organizations</h2>
        <button
          type="button"
          onClick={openCreate}
          className="h-10 px-4 rounded-xl bg-[#135BEC] text-white font-semibold flex items-center gap-2 hover:opacity-95"
        >
          <Plus size={18} />
          Add Organization
        </button>
      </div>
      {message && (
        <div
          className={`mx-4 mt-3 px-3 py-2 rounded-lg text-sm font-medium ${
            message.type === "success" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
          }`}
        >
          {message.text}
        </div>
      )}
      <div className="p-4 sm:p-6">
        {isLoading && <p className="text-slate-500 text-sm">Loading…</p>}
        {isError && (
          <p className="text-red-600 text-sm">{(error as { message?: string })?.message || "Failed to load."}</p>
        )}
        {!isLoading && !isError && organizations.length === 0 && (
          <p className="text-slate-500 text-sm">No organizations yet. Add one to get started.</p>
        )}
        {!isLoading && !isError && organizations.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600 font-semibold">
                  <th className="py-3 pr-4">Name</th>
                  <th className="py-3 pr-4">Short name</th>
                  <th className="py-3 pr-4">Slug</th>
                  <th className="py-3 pr-4">Website</th>
                  <th className="py-3 w-24">Actions</th>
                </tr>
              </thead>
              <tbody>
                {organizations.map((org) => (
                  <tr key={org._id} className="border-b border-slate-100 hover:bg-slate-50/50">
                    <td className="py-3 pr-4 font-medium text-slate-900">{org.name}</td>
                    <td className="py-3 pr-4 text-slate-600">{org.shortName || "—"}</td>
                    <td className="py-3 pr-4 text-slate-600">{org.slug}</td>
                    <td className="py-3 pr-4 text-slate-600 truncate max-w-[180px]">
                      {org.website ? (
                        <a href={org.website} target="_blank" rel="noopener noreferrer" className="text-[#135BEC] hover:underline truncate block">
                          {org.website}
                        </a>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="py-3 flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(org)}
                        className="h-9 w-9 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-500"
                        aria-label="Edit"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(org._id)}
                        className="h-9 w-9 rounded-xl hover:bg-red-50 flex items-center justify-center text-red-600"
                        aria-label="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-lg font-extrabold text-slate-900">
                {editing ? "Edit Organization" : "Add Organization"}
              </h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-1">Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full h-11 rounded-xl border border-slate-200 px-3 text-slate-800"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-1">Short name</label>
                <input
                  type="text"
                  value={form.shortName}
                  onChange={(e) => setForm((f) => ({ ...f, shortName: e.target.value }))}
                  className="w-full h-11 rounded-xl border border-slate-200 px-3 text-slate-800"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-1">Slug</label>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                  className="w-full h-11 rounded-xl border border-slate-200 px-3 text-slate-800"
                  placeholder="e.g. ssc"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-1">Logo</label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/gif,image/webp"
                  onChange={handleFileChange}
                  disabled={uploading}
                  className="hidden"
                  aria-hidden
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="w-full h-11 rounded-xl border border-slate-200 border-dashed flex items-center justify-center gap-2 text-slate-600 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-70 font-medium text-sm"
                >
                  <Upload size={18} />
                  {uploading ? "Uploading…" : "Upload logo image"}
                </button>
                {uploadError && (
                  <p className="mt-1.5 text-xs text-red-600">{uploadError}</p>
                )}
                {form.logoUrl && (
                  <div className="mt-2 flex items-center gap-3">
                    <div className="h-12 w-12 rounded-lg border border-slate-200 bg-slate-50 overflow-hidden shrink-0 flex items-center justify-center">
                      <img
                        src={form.logoUrl}
                        alt="Logo preview"
                        className="h-full w-full object-contain"
                        onError={(e) => { e.currentTarget.style.display = "none"; }}
                      />
                    </div>
                    <span className="text-xs text-slate-500 truncate flex-1 min-w-0">{form.logoUrl}</span>
                  </div>
                )}
                <p className="mt-2 text-xs text-slate-500">Or enter logo URL below</p>
                <input
                  type="url"
                  value={form.logoUrl}
                  onChange={(e) => setForm((f) => ({ ...f, logoUrl: e.target.value }))}
                  placeholder="https://..."
                  className="w-full h-11 rounded-xl border border-slate-200 px-3 text-slate-800 mt-1"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-1">Website</label>
                <input
                  type="url"
                  value={form.website}
                  onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
                  className="w-full h-11 rounded-xl border border-slate-200 px-3 text-slate-800"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => { setModalOpen(false); setEditing(null); }}
                  className="flex-1 h-11 rounded-xl border border-slate-200 font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  className="flex-1 h-11 rounded-xl bg-[#135BEC] text-white font-semibold hover:opacity-95 disabled:opacity-70"
                >
                  {editing ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
