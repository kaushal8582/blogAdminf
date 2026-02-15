"use client";
import React from "react";
import Link from "next/link";
import { PlusCircle, FileText, RefreshCcw, Send } from "lucide-react";
import type { QuickAction } from "./types";

const iconMap: Record<QuickAction["icon"], React.ReactNode> = {
  plus: <PlusCircle size={22} />,
  file: <FileText size={22} />,
  refresh: <RefreshCcw size={22} />,
  send: <Send size={22} />,
};

const baseClass =
  "h-[84px] sm:h-[92px] rounded-2xl border transition flex flex-col items-center justify-center gap-2 sm:gap-3 w-full";

export default function QuickActionCard({ item }: { item: QuickAction }) {
  const isPrimary = item.tone === "primary";
  const activeClass = isPrimary
    ? "bg-[#135BEC] text-white border-[#135BEC] shadow-[0_10px_15px_-3px_rgba(19,91,236,0.20),0_4px_6px_-4px_rgba(19,91,236,0.20)]"
    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50";

  const content = (
    <>
      <span className={isPrimary ? "text-white" : "text-slate-700"}>{iconMap[item.icon]}</span>
      <p className="font-extrabold text-sm sm:text-base">{item.label}</p>
    </>
  );

  if (item.href) {
    return (
      <Link href={item.href} className={`${baseClass} ${activeClass}`}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={`${baseClass} ${activeClass}`}>
      {content}
    </button>
  );
}
