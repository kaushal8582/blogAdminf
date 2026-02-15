import React from "react";

export default function SectionHeader({
  icon,
  title,
  action,
}: {
  icon?: React.ReactNode;
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-100 flex items-center justify-between gap-3 flex-wrap">
      <div className="flex items-center gap-3">
        {icon ? (
          <div className="h-9 w-9 rounded-xl bg-blue-50 text-[#135BEC] flex items-center justify-center shrink-0">
            {icon}
          </div>
        ) : null}
        <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">{title}</h3>
      </div>
      {action}
    </div>
  );
}
