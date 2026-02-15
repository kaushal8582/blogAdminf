import React from "react";

export default function FormSectionShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6">
      {children}
    </div>
  );
}
