import React from "react";

export default function IconTitle({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-10 w-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#135BEC] shrink-0">
        {icon}
      </div>
      <h3 className="text-[15px] sm:text-[16px] font-extrabold text-slate-900">{title}</h3>
    </div>
  );
}
