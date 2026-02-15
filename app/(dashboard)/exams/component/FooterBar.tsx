import React from "react";

export default function FooterBar() {
  return (
    <div className="py-8 sm:py-10 text-[12px] text-slate-400 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
      <p>© 2024 GovJob Portal Administration System. v2.4.0</p>
      <div className="flex items-center gap-4 sm:gap-5">
        <button type="button" className="hover:text-slate-600 transition">
          Documentation
        </button>
        <button type="button" className="hover:text-slate-600 transition">
          Support
        </button>
        <button type="button" className="hover:text-slate-600 transition">
          API Details
        </button>
      </div>
    </div>
  );
}
