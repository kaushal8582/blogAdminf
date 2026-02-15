"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import AdminLoginCard from "./component/AdminLoginCard";
import LogoMark from "./component/LogoMark";
import { useAuth } from "@/contexts/AuthContext";

export default function AdminLoginPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace("/");
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading || isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#EEF6FF] flex items-center justify-center">
        <p className="text-slate-500 font-medium">Loading…</p>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#EEF6FF]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-white/60 blur-2xl" />
        <div className="absolute -bottom-40 -right-40 h-[520px] w-[520px] rounded-full bg-white/60 blur-2xl" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-4 py-10 sm:py-14">
        <div className="flex flex-col items-center">
          <LogoMark />

          <div className="mt-8 w-full sm:mt-10">
            <AdminLoginCard />
          </div>

          <Link
            href="/"
            className="mt-8 flex items-center gap-2 font-semibold text-slate-500 transition hover:text-slate-700"
          >
            <ArrowLeft size={16} />
            Back to Job Portal
          </Link>

          <p className="mt-4 text-center text-[12px] leading-5 text-slate-400">
            © 2024 Indian Govt Job Alerts Portal.
            <br />
            Ministry of Electronics &amp; IT Department.
          </p>
        </div>
      </div>
    </div>
  );
}
