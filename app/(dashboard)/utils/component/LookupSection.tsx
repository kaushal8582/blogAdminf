"use client";

import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Pencil, Trash2 } from "lucide-react";
import {
  getLookups,
  createLookup,
  updateLookup,
  deleteLookup,
  type Lookup,
  type LookupType,
  type CreateLookupBody,
} from "@/lib/lookups-api";

const TITLES: Record<LookupType, string> = {
  jobCategory: "Job Categories",
  examType: "Exam Types",
  employmentType: "Employment Types",
};

const SINGULAR: Record<LookupType, string> = {
  jobCategory: "Job Category",
  examType: "Exam Type",
  employmentType: "Employment Type",
};

export default function LookupSection({ type }: { type: LookupType }) {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Lookup | null>(null);
  const [label, setLabel] = useState("");
  const [order, setOrder] = useState(0);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const { data: items = [], isLoading, isError, error } = useQuery({
    queryKey: ["lookups", type],
    queryFn: () => getLookups(type),
  });

  const createMutation = useMutation({
    mutationFn: (body: CreateLookupBody) => createLookup(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["lookups", type] });
      setModalOpen(false);
      setLabel("");
      setOrder(0);
      setMessage({ type: "success", text: "Created." });
      setTimeout(() => setMessage(null), 3000);
    },
    onError: (err: { message?: string }) => {
      setMessage({ type: "error", text: err.message || "Failed to create." });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, body }: { id: string; body: { label?: string; order?: number } }) =>
      updateLookup(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["lookups", type] });
      setModalOpen(false);
      setEditing(null);
      setLabel("");
      setOrder(0);
      setMessage({ type: "success", text: "Updated." });
      setTimeout(() => setMessage(null), 3000);
    },
    onError: (err: { message?: string }) => {
      setMessage({ type: "error", text: err.message || "Failed to update." });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteLookup,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["lookups", type] });
      setMessage({ type: "success", text: "Deleted." });
      setTimeout(() => setMessage(null), 3000);
    },
    onError: (err: { message?: string }) => {
      setMessage({ type: "error", text: err.message || "Failed to delete." });
    },
  });

  const openCreate = () => {
    setEditing(null);
    setLabel("");
    setOrder(items.length);
    setModalOpen(true);
  };

  const openEdit = (item: Lookup) => {
    setEditing(item);
    setLabel(item.label);
    setOrder(item.order ?? 0);
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      updateMutation.mutate({ id: editing._id, body: { label: label.trim(), order } });
    } else {
      createMutation.mutate({ type, label: label.trim(), order });
    }
  };

  const handleDelete = (id: string) => {
    if (typeof window !== "undefined" && window.confirm("Delete this item?")) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-4 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between flex-wrap gap-2">
        <h2 className="text-lg font-extrabold text-slate-900">{TITLES[type]}</h2>
        <button
          type="button"
          onClick={openCreate}
          className="h-10 px-4 rounded-xl bg-[#135BEC] text-white font-semibold flex items-center gap-2 hover:opacity-95"
        >
          <Plus size={18} />
          Add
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
        {!isLoading && !isError && items.length === 0 && (
          <p className="text-slate-500 text-sm">No items yet. Add one to get started.</p>
        )}
        {!isLoading && !isError && items.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600 font-semibold">
                  <th className="py-3 pr-4">Label</th>
                  <th className="py-3 pr-4">Order</th>
                  <th className="py-3 w-24">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item._id} className="border-b border-slate-100 hover:bg-slate-50/50">
                    <td className="py-3 pr-4 font-medium text-slate-900">{item.label}</td>
                    <td className="py-3 pr-4 text-slate-600">{item.order ?? 0}</td>
                    <td className="py-3 flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        className="h-9 w-9 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-500"
                        aria-label="Edit"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item._id)}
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
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-lg font-extrabold text-slate-900">
                {editing ? `Edit ${SINGULAR[type]}` : `Add ${SINGULAR[type]}`}
              </h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-1">Label *</label>
                <input
                  type="text"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  className="w-full h-11 rounded-xl border border-slate-200 px-3 text-slate-800"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-1">Order</label>
                <input
                  type="number"
                  value={order}
                  onChange={(e) => setOrder(Number(e.target.value) || 0)}
                  className="w-full h-11 rounded-xl border border-slate-200 px-3 text-slate-800"
                  min={0}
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
