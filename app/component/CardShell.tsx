import React from "react";

export default function CardShell({
  title,
  right,
  children,
}: {
  title: string;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden min-w-0">
      <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-slate-100 flex items-center justify-between gap-3 flex-wrap">
        <div className="min-w-0">
          <p className="text-[14px] sm:text-[16px] font-extrabold text-slate-900 truncate">{title}</p>
        </div>
        {right}
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );
}
