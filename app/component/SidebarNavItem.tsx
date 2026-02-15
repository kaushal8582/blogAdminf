"use client";
import React from "react";
import Link from "next/link";
import {
  LayoutGrid,
  Briefcase,
  FileText,
  Award,
  BadgeCheck,
  BookOpen,
  Users,
  Settings,
} from "lucide-react";
import type { NavItem } from "./types";

const iconMap: Record<NavItem["icon"], React.ReactNode> = {
  grid: <LayoutGrid size={18} />,
  briefcase: <Briefcase size={18} />,
  file: <FileText size={18} />,
  award: <Award size={18} />,
  id: <BadgeCheck size={18} />,
  book: <BookOpen size={18} />,
  users: <Users size={18} />,
  settings: <Settings size={18} />,
};

export default function SidebarNavItem({
  item,
  isActive,
  onNavigate,
}: {
  item: NavItem;
  isActive: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={[
        "w-full h-12 rounded-xl px-4 flex items-center gap-3 text-left font-semibold transition",
        isActive
          ? "bg-[#135BEC] text-white shadow-[0_10px_15px_-3px_rgba(19,91,236,0.20),0_4px_6px_-4px_rgba(19,91,236,0.20)]"
          : "text-slate-600 hover:bg-slate-100",
      ].join(" ")}
    >
      <span className={isActive ? "text-white" : "text-slate-500"}>{iconMap[item.icon]}</span>
      <span className="truncate">{item.label}</span>
    </Link>
  );
}
