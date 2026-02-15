import React from "react";

export default function FooterLinks() {
  return (
    <div className="mt-8 sm:mt-10 border-t border-slate-200 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[12px] text-slate-400">
      <p>© 2024 Jobs Management Dashboard. All Rights Reserved.</p>
      <div className="flex items-center gap-4 sm:gap-5">
        <button type="button" className="hover:text-slate-600 transition">
          Help Center
        </button>
        <button type="button" className="hover:text-slate-600 transition">
          Privacy Policy
        </button>
        <button type="button" className="hover:text-slate-600 transition">
          Terms of Service
        </button>
      </div>
    </div>
  );
}
