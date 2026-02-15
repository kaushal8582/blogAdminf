"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Wrench } from "lucide-react";
import SidebarNavItem from "./SidebarNavItem";
import SidebarProfile from "./SidebarProfile";
import type { NavItem } from "./types";

const nav: NavItem[] = [
  { id: "1", label: "Dashboard", href: "/", icon: "grid" },
  { id: "2", label: "Job Posts", href: "/jobs", icon: "briefcase" },
  { id: "7", label: "Exams", href: "/exams", icon: "file" },
  { id: "3", label: "Results", href: "/results", icon: "award" },
  { id: "4", label: "Admit Cards", href: "/admit-cards", icon: "id" },
  { id: "5", label: "Syllabus", href: "/syllabus", icon: "book" },
  { id: "6", label: "Subscribers", href: "/subscribers", icon: "users" },
  { id: "8", label: "Utils", href: "/utils", icon: "settings" },
];

export default function Sidebar({ onCloseMobile }: { onCloseMobile: () => void }) {
  const pathname = usePathname();

  return (
    <div className="h-full flex flex-col overflow-y-auto">
      {/* Brand */}
      <div className="px-4 sm:px-5 pt-5 pb-4 border-b border-slate-100 flex items-center justify-between shrink-0">
        <Link href="/" className="flex items-center gap-3 min-w-0" onClick={onCloseMobile}>
          <div className="h-10 w-10 rounded-xl bg-[#135BEC] text-white flex items-center justify-center shrink-0">
            <Wrench size={18} />
          </div>
          <p className="text-[16px] sm:text-[18px] font-extrabold text-[#135BEC] truncate">SarkariPortal</p>
        </Link>

        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden h-10 w-10 rounded-xl hover:bg-slate-100 flex items-center justify-center shrink-0"
          aria-label="Close menu"
        >
          <X size={18} className="text-slate-600" />
        </button>
      </div>

      {/* Nav */}
      <nav className="px-4 sm:px-5 py-5 space-y-2 flex-1 min-h-0" aria-label="Main">
        {nav.map((n) => (
          <SidebarNavItem
            key={n.id}
            item={n}
            isActive={pathname === n.href || (n.href !== "/" && pathname.startsWith(n.href))}
            onNavigate={onCloseMobile}
          />
        ))}
      </nav>

      <SidebarProfile />
    </div>
  );
}
