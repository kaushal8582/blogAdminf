import React from "react";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditExamPage({ params }: Props) {
  await params;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Edit Exam</h1>
      <p className="text-slate-600">Edit exam details — form coming soon.</p>
      <div className="rounded-2xl border border-slate-200 bg-white p-8 min-h-[280px] flex items-center justify-center">
        <p className="text-slate-400">Edit exam form placeholder.</p>
      </div>
    </div>
  );
}
