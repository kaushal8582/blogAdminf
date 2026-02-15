import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function PageBtn({
  active,
  children,
  ariaLabel,
}: {
  active?: boolean;
  children: React.ReactNode;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      className={`h-10 w-10 rounded-xl border transition font-extrabold text-sm
        ${active ? "bg-[#135BEC] border-[#135BEC] text-white" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"}`}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}

export default function PaginationBar() {
  return (
    <div className="flex items-center justify-end gap-2 flex-wrap">
      <PageBtn ariaLabel="Previous page">
        <ChevronLeft size={16} />
      </PageBtn>
      <PageBtn active>1</PageBtn>
      <PageBtn>2</PageBtn>
      <PageBtn>3</PageBtn>
      <span className="px-2 text-slate-400 font-extrabold">…</span>
      <PageBtn>9</PageBtn>
      <PageBtn ariaLabel="Next page">
        <ChevronRight size={16} />
      </PageBtn>
    </div>
  );
}
