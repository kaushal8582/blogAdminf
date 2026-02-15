"use client";
import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

type Props = {
  children: React.ReactNode;
};

export default function AdminLayout({ children }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      {/* Mobile sidebar overlay */}
      <div
        className={[
          "fixed inset-0 z-40 bg-black/30 lg:hidden transition-opacity",
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        ].join(" ")}
        onClick={() => setMobileOpen(false)}
      />

      {/* Sidebar */}
      <div
        className={[
          "fixed z-50 lg:z-auto lg:static inset-y-0 left-0 w-[260px] xl:w-[280px] bg-white border-r border-slate-200 flex flex-col",
          "transform transition-transform duration-200 ease-out lg:transform-none",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        ].join(" ")}
      >
        <Sidebar onCloseMobile={() => setMobileOpen(false)} />
      </div>

      {/* Main */}
      <div className="  min-w-0 flex-1">
        <Topbar onOpenMobile={() => setMobileOpen(true)} />
        <main className="px-3 sm:px-6 lg:px-8 py-4 sm:py-6">{children}</main>
      </div>
    </div>
  );
}
