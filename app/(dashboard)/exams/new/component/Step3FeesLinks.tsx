import React from "react";
import Link from "next/link";
import { BadgeIndianRupee, Link2, ExternalLink } from "lucide-react";
import Card from "./Card";
import SectionHeader from "./SectionHeader";
import TextField from "./TextField";

export default function Step3FeesLinks() {
  return (
    <div className="space-y-6 pb-8">
      <Card className="overflow-hidden">
        <SectionHeader
          icon={<BadgeIndianRupee size={18} />}
          title="Application Fee Structure"
        />

        <div className="p-4 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <TextField label="Gen / OBC / EWS" placeholder="₹ 500" />
            <TextField label="SC / ST / PH" placeholder="₹ 0" />
            <TextField label="All Category Female" placeholder="₹ 0" />
          </div>

          <TextField
            label="Fee Payment Method"
            placeholder="Debit Card, Credit Card, Net Banking, UPI, etc."
          />
        </div>
      </Card>

      <Card className="overflow-hidden">
        <SectionHeader icon={<Link2 size={18} />} title="Important Links" />

        <div className="p-4 sm:p-6 space-y-4">
          <div className="relative">
            <label className="block text-[11px] sm:text-[12px] font-extrabold tracking-[1.2px] uppercase text-slate-400 mb-2">
              Apply Online URL
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                placeholder="https://ssc.gov.in/apply"
                className="flex-1 min-w-0 h-11 rounded-xl border border-slate-200 bg-slate-50/50 px-4 pr-12 outline-none text-slate-700 placeholder:text-slate-400 focus:bg-white focus:border-[#135BEC] focus:ring-4 focus:ring-blue-100 transition text-sm"
              />
              <button
                type="button"
                className="h-11 w-11 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center shrink-0"
                aria-label="Open link"
              >
                <ExternalLink size={16} className="text-slate-500" />
              </button>
            </div>
          </div>

          <div className="relative">
            <label className="block text-[11px] sm:text-[12px] font-extrabold tracking-[1.2px] uppercase text-slate-400 mb-2">
              Official Website
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                placeholder="https://ssc.gov.in"
                className="flex-1 min-w-0 h-11 rounded-xl border border-slate-200 bg-slate-50/50 px-4 pr-12 outline-none text-slate-700 placeholder:text-slate-400 focus:bg-white focus:border-[#135BEC] focus:ring-4 focus:ring-blue-100 transition text-sm"
              />
              <button
                type="button"
                className="h-11 w-11 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center shrink-0"
                aria-label="Open link"
              >
                <ExternalLink size={16} className="text-slate-500" />
              </button>
            </div>
          </div>
        </div>
      </Card>

      <div className="flex flex-col sm:flex-row gap-3 justify-end">
        <Link
          href="/exams/new/step-2"
          className="h-11 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 font-extrabold inline-flex items-center justify-center hover:bg-slate-50"
        >
          Back to Step 2
        </Link>
        <Link
          href="/exams/new/step-4"
          className="h-11 px-5 rounded-xl bg-[#135BEC] text-white font-extrabold inline-flex items-center justify-center shadow-[0_10px_15px_-3px_rgba(19,91,236,0.2)] hover:opacity-95"
        >
          Next: Review & Publish
        </Link>
      </div>
    </div>
  );
}
