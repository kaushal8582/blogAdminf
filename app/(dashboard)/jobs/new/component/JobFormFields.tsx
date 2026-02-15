"use client";

import React from "react";
import type { CreateJobBody } from "@/lib/jobs-api";

type Org = { _id: string; name: string; shortName?: string };
type LookupItem = { _id: string; label: string };

export default function JobFormFields({
  form,
  setForm,
  organizations,
  jobCategories,
  employmentTypes,
}: {
  form: CreateJobBody & { importantDates?: Array<{ label: string; date: string; order?: number }>; links?: Array<{ label: string; url: string; order?: number }> };
  setForm: React.Dispatch<React.SetStateAction<CreateJobBody & { importantDates?: Array<{ label: string; date: string; order?: number }>; links?: Array<{ label: string; url: string; order?: number }> }>>;
  organizations: Org[];
  jobCategories: LookupItem[];
  employmentTypes: LookupItem[];
}) {
  const update = (key: string, value: unknown) => setForm((prev) => ({ ...prev, [key]: value }));

  const addImportantDate = () => {
    setForm((prev) => ({
      ...prev,
      importantDates: [...(prev.importantDates || []), { label: "", date: "", order: (prev.importantDates?.length ?? 0) }],
    }));
  };
  const updateImportantDate = (i: number, field: "label" | "date", value: string) => {
    setForm((prev) => {
      const arr = [...(prev.importantDates || [])];
      arr[i] = { ...arr[i], [field]: value, order: arr[i]?.order ?? i };
      return { ...prev, importantDates: arr };
    });
  };
  const removeImportantDate = (i: number) => {
    setForm((prev) => ({ ...prev, importantDates: (prev.importantDates || []).filter((_, idx) => idx !== i) }));
  };

  const addLink = () => {
    setForm((prev) => ({
      ...prev,
      links: [...(prev.links || []), { label: "", url: "", order: (prev.links?.length ?? 0) }],
    }));
  };
  const updateLink = (i: number, field: "label" | "url", value: string) => {
    setForm((prev) => {
      const arr = [...(prev.links || [])];
      arr[i] = { ...arr[i], [field]: value, order: arr[i]?.order ?? i };
      return { ...prev, links: arr };
    });
  };
  const removeLink = (i: number) => {
    setForm((prev) => ({ ...prev, links: (prev.links || []).filter((_, idx) => idx !== i) }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6">
        <h3 className="text-base font-extrabold text-slate-900">General Information</h3>
        <div className="mt-4 space-y-4">
          <div>
            <label className="block text-[12px] font-extrabold uppercase text-slate-400 mb-1">Job Title *</label>
            <input
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              className="w-full h-11 rounded-xl border border-slate-200 px-4 text-slate-800"
              placeholder="e.g. SSC CGL 2024 Recruitment"
              required
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-extrabold uppercase text-slate-400 mb-1">Organization *</label>
              <select
                value={form.organization}
                onChange={(e) => update("organization", e.target.value)}
                className="w-full h-11 rounded-xl border border-slate-200 px-4 text-slate-800"
                required
              >
                <option value="">Select</option>
                {organizations.map((o) => (
                  <option key={o._id} value={o._id}>{o.shortName || o.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-extrabold uppercase text-slate-400 mb-1">Job Category *</label>
              <select
                value={form.jobCategory}
                onChange={(e) => update("jobCategory", e.target.value)}
                className="w-full h-11 rounded-xl border border-slate-200 px-4 text-slate-800"
                required
              >
                <option value="">Select</option>
                {jobCategories.map((c) => (
                  <option key={c._id} value={c.label}>{c.label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[12px] font-extrabold uppercase text-slate-400 mb-1">Total Vacancies</label>
              <input
                type="number"
                value={form.totalVacancies ?? ""}
                onChange={(e) => update("totalVacancies", e.target.value ? Number(e.target.value) : null)}
                className="w-full h-11 rounded-xl border border-slate-200 px-4 text-slate-800"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-[12px] font-extrabold uppercase text-slate-400 mb-1">Employment Type *</label>
              <select
                value={form.employmentType}
                onChange={(e) => update("employmentType", e.target.value)}
                className="w-full h-11 rounded-xl border border-slate-200 px-4 text-slate-800"
                required
              >
                <option value="">Select</option>
                {employmentTypes.map((e) => (
                  <option key={e._id} value={e.label}>{e.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-extrabold uppercase text-slate-400 mb-1">Location</label>
              <input
                value={form.location ?? ""}
                onChange={(e) => update("location", e.target.value)}
                className="w-full h-11 rounded-xl border border-slate-200 px-4 text-slate-800"
                placeholder="e.g. All India"
              />
            </div>
          </div>
          <div>
            <label className="block text-[12px] font-extrabold uppercase text-slate-400 mb-1">Description</label>
            <textarea
              value={form.description ?? ""}
              onChange={(e) => update("description", e.target.value)}
              className="w-full min-h-[120px] rounded-xl border border-slate-200 px-4 py-3 text-slate-800"
              placeholder="HTML or plain text"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-extrabold uppercase text-slate-400 mb-1">Application Deadline</label>
              <input
                type="date"
                value={form.applicationDeadline ? new Date(form.applicationDeadline).toISOString().slice(0, 10) : ""}
                onChange={(e) => update("applicationDeadline", e.target.value ? new Date(e.target.value).toISOString() : null)}
                className="w-full h-11 rounded-xl border border-slate-200 px-4 text-slate-800"
              />
            </div>
            <div>
              <label className="block text-[12px] font-extrabold uppercase text-slate-400 mb-1">Status</label>
              <select
                value={form.status ?? "DRAFT"}
                onChange={(e) => update("status", e.target.value)}
                className="w-full h-11 rounded-xl border border-slate-200 px-4 text-slate-800"
              >
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6">
        <h3 className="text-base font-extrabold text-slate-900">Fee Structure</h3>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-[12px] font-extrabold uppercase text-slate-400 mb-1">Gen / OBC / EWS</label>
            <input
              value={form.feeStructure?.genObcEws ?? ""}
              onChange={(e) => setForm((prev) => ({ ...prev, feeStructure: { ...prev.feeStructure, genObcEws: e.target.value } }))}
              className="w-full h-11 rounded-xl border border-slate-200 px-4 text-slate-800"
              placeholder="₹ 500"
            />
          </div>
          <div>
            <label className="block text-[12px] font-extrabold uppercase text-slate-400 mb-1">SC / ST / PH</label>
            <input
              value={form.feeStructure?.scStPh ?? ""}
              onChange={(e) => setForm((prev) => ({ ...prev, feeStructure: { ...prev.feeStructure, scStPh: e.target.value } }))}
              className="w-full h-11 rounded-xl border border-slate-200 px-4 text-slate-800"
              placeholder="₹ 0"
            />
          </div>
          <div>
            <label className="block text-[12px] font-extrabold uppercase text-slate-400 mb-1">Female</label>
            <input
              value={form.feeStructure?.female ?? ""}
              onChange={(e) => setForm((prev) => ({ ...prev, feeStructure: { ...prev.feeStructure, female: e.target.value } }))}
              className="w-full h-11 rounded-xl border border-slate-200 px-4 text-slate-800"
              placeholder="₹ 0"
            />
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-[12px] font-extrabold uppercase text-slate-400 mb-1">Payment Methods</label>
          <input
            value={form.feeStructure?.paymentMethods ?? ""}
            onChange={(e) => setForm((prev) => ({ ...prev, feeStructure: { ...prev.feeStructure, paymentMethods: e.target.value } }))}
            className="w-full h-11 rounded-xl border border-slate-200 px-4 text-slate-800"
            placeholder="Debit Card, Credit Card, Net Banking"
          />
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-slate-900">Important Dates</h3>
          <button type="button" onClick={addImportantDate} className="text-[#135BEC] font-semibold text-sm hover:underline">
            + Add
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {(form.importantDates || []).map((d, i) => (
            <div key={i} className="flex gap-2 items-center flex-wrap">
              <input
                value={d.label}
                onChange={(e) => updateImportantDate(i, "label", e.target.value)}
                placeholder="Label"
                className="flex-1 min-w-[120px] h-11 rounded-xl border border-slate-200 px-4 text-slate-800"
              />
              <input
                type="date"
                value={d.date ? new Date(d.date).toISOString().slice(0, 10) : ""}
                onChange={(e) => updateImportantDate(i, "date", e.target.value ? new Date(e.target.value).toISOString() : "")}
                className="w-[140px] h-11 rounded-xl border border-slate-200 px-4 text-slate-800"
              />
              <button type="button" onClick={() => removeImportantDate(i)} className="text-red-600 text-sm font-semibold">
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-slate-900">Links</h3>
          <button type="button" onClick={addLink} className="text-[#135BEC] font-semibold text-sm hover:underline">
            + Add
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {(form.links || []).map((l, i) => (
            <div key={i} className="flex gap-2 items-center flex-wrap">
              <input
                value={l.label}
                onChange={(e) => updateLink(i, "label", e.target.value)}
                placeholder="Label"
                className="flex-1 min-w-[120px] h-11 rounded-xl border border-slate-200 px-4 text-slate-800"
              />
              <input
                value={l.url}
                onChange={(e) => updateLink(i, "url", e.target.value)}
                placeholder="URL"
                type="url"
                className="flex-1 min-w-[180px] h-11 rounded-xl border border-slate-200 px-4 text-slate-800"
              />
              <button type="button" onClick={() => removeLink(i)} className="text-red-600 text-sm font-semibold">
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
