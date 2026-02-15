"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AtSign, Eye, EyeOff, ShieldCheck } from "lucide-react";
import AuthInput from "./AuthInput";
import { useAuth } from "@/contexts/AuthContext";
import { login as loginApi } from "@/lib/auth-api";
import type { ApiError } from "@/lib/api";

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  remember: z.boolean().optional(),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function AdminLoginCard() {
  const [showPass, setShowPass] = useState(false);
  const { setToken } = useAuth();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: false },
  });

  const loginMutation = useMutation({
    mutationFn: (data: LoginFormData) => loginApi(data.email, data.password),
    onSuccess: (res) => {
      setToken(res.data.token);
      router.replace("/");
    },
    onError: (err: ApiError) => {
      setError("root", { type: "server", message: err.message || "Login failed" });
    },
  });

  const onSubmit = handleSubmit((data) => {
    loginMutation.mutate(data);
  });

  const rootError = errors.root?.message ?? loginMutation.error?.message;

  return (
    <form onSubmit={onSubmit} className="w-full max-w-[520px] mx-auto bg-white rounded-2xl border border-slate-200 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.25)]">
      <div className="p-6 sm:p-8">
        <div className="space-y-5">
          {rootError && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-[13px] font-medium text-red-600">
              {rootError}
            </div>
          )}

          <AuthInput
            label="Admin Email Address"
            type="email"
            placeholder="admin@example.com"
            icon={<AtSign size={18} />}
            rightSlot={<span className="text-slate-400 font-semibold">@</span>}
            {...register("email")}
            error={errors.email?.message}
          />

          <AuthInput
            label="Password"
            type={showPass ? "text" : "password"}
            placeholder="••••••••"
            rightSlot={
              <button
                type="button"
                onClick={() => setShowPass((s) => !s)}
                className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-50"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            }
            {...register("password")}
            error={errors.password?.message}
          />

          <div className="flex items-center justify-between gap-3">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-slate-300 text-[#135BEC] focus:ring-[#135BEC]"
                {...register("remember")}
              />
              <span className="text-slate-600 font-medium">Remember me</span>
            </label>

            <button
              type="button"
              className="font-semibold text-[#135BEC] hover:underline"
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            disabled={isSubmitting || loginMutation.isPending}
            className="h-12 w-full rounded-xl bg-[#135BEC] font-extrabold text-white shadow-[0_10px_15px_-3px_rgba(19,91,236,0.20),0_4px_6px_-4px_rgba(19,91,236,0.20)] transition hover:opacity-95 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loginMutation.isPending ? "Signing in…" : "Sign In to Dashboard"}
          </button>

          <div className="mt-2 rounded-xl bg-blue-50 border border-blue-100 px-4 py-3 flex items-center justify-center gap-2 text-[#135BEC] font-extrabold text-[12px] tracking-[1.4px] uppercase">
            <ShieldCheck size={16} />
            Authorized personnel only
          </div>
        </div>
      </div>
    </form>
  );
}
