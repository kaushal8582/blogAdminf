import React from "react";

export default function TextField({
  label,
  placeholder,
  rightSlot,
}: {
  label: string;
  placeholder?: string;
  rightSlot?: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-[12px] font-extrabold tracking-[1.2px] uppercase text-slate-400 mb-2">
        {label}
      </label>
      <div className="relative">
        <input
          className="w-full h-11 rounded-xl border border-slate-200 bg-slate-50/50 px-4 pr-12 outline-none text-slate-700 placeholder:text-slate-400 focus:bg-white focus:border-[#135BEC] focus:ring-4 focus:ring-blue-100 transition text-sm sm:text-base"
          placeholder={placeholder}
          type="text"
        />
        {rightSlot ? (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightSlot}</div>
        ) : null}
      </div>
    </div>
  );
}
