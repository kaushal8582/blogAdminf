import React from "react";
import { CheckCircle2, AlertCircle, BarChart3 } from "lucide-react";
import Card from "./Card";
import SectionHeader from "./SectionHeader";

function Item({
  ok,
  title,
  desc,
}: {
  ok: boolean;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="mt-0.5 shrink-0">
        {ok ? (
          <CheckCircle2 size={18} className="text-green-600" />
        ) : (
          <AlertCircle size={18} className="text-amber-500" />
        )}
      </div>
      <div className="min-w-0">
        <p className="font-extrabold text-slate-900 text-sm sm:text-base">{title}</p>
        <p className="text-[12px] text-slate-500">{desc}</p>
      </div>
    </div>
  );
}

export default function FinalChecklistCard() {
  return (
    <Card className="overflow-hidden">
      <SectionHeader title="Final Checklist" />

      <div className="p-4 sm:p-6 space-y-5">
        <Item ok title="Post Count Verified" desc="Total vacancies match the official PDF." />
        <Item ok title="Official PDF Reachable" desc="Document link is active and valid." />
        <Item ok title="Timeline Validated" desc="All dates follow chronological order." />
        <Item ok={false} title="SEO Meta Description" desc='Check for keywords like "SSC CGL", "Govt Jobs".' />
        <Item ok title="Payment Links Active" desc="Gateway connection confirmed." />

        <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-blue-50 text-[#135BEC] flex items-center justify-center shrink-0">
            <BarChart3 size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold tracking-widest text-slate-400">REACH ESTIMATION</p>
            <p className="font-extrabold text-slate-900 text-sm sm:text-base">~45k-60k students</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
