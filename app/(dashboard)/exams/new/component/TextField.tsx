import React from "react";

export default function TextField({
  label,
  placeholder,
}: {
  label: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-[11px] sm:text-[12px] font-extrabold tracking-[1.2px] uppercase text-slate-400 mb-2">
        {label}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full h-11 rounded-xl border border-slate-200 bg-slate-50/50 px-4 outline-none text-slate-700 placeholder:text-slate-400 focus:bg-white focus:border-[#135BEC] focus:ring-4 focus:ring-blue-100 transition text-sm sm:text-base"
      />
    </div>
  );
}
