import React from "react";
import { ChevronDown } from "lucide-react";

type Option = string | { value: string; label: string };

function normalizeOptions(options: Option[]): { value: string; label: string }[] {
  return options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));
}

export default function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: Option[];
  onChange?: (value: string) => void;
}) {
  const opts = normalizeOptions(options);
  return (
    <div>
      <p className="text-[12px] font-extrabold tracking-[1.4px] uppercase text-slate-400 mb-2">
        {label}
      </p>

      <div className="relative">
        <select
          className="w-full h-11 rounded-xl border border-slate-200 bg-white px-4 pr-10 text-slate-700 outline-none text-sm sm:text-base"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          aria-label={label}
        >
          {opts.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
      </div>
    </div>
  );
}
