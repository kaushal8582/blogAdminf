"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function RequireAuth({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { isAuthenticated, isLoading, token } = useAuth();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (isLoading) return;
    if (!token) {
      router.replace("/auth/login");
      return;
    }
    if (token && !isAuthenticated) {
      router.replace("/auth/login");
    }
  }, [token, isAuthenticated, isLoading, router]);

  if (typeof window !== "undefined" && token && isLoading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="text-slate-500 font-medium">Loading…</div>
      </div>
    );
  }

  if (typeof window !== "undefined" && !token) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="text-slate-500 font-medium">Redirecting to login…</div>
      </div>
    );
  }

  return <>{children}</>;
}
