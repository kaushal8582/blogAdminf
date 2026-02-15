"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { User } from "@/lib/auth-api";
import { getMe } from "@/lib/auth-api";

const AUTH_TOKEN_KEY = "auth_token";

type AuthContextValue = {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  setToken: (token: string | null) => void;
  logout: () => void;
  refetchUser: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const [token, setTokenState] = useState<string | null>(null);

  const tokenFromStorage =
    typeof window !== "undefined" ? localStorage.getItem(AUTH_TOKEN_KEY) : null;
  const effectiveToken = token ?? tokenFromStorage;

  const setToken = useCallback((newToken: string | null) => {
    if (typeof window !== "undefined") {
      if (newToken) {
        localStorage.setItem(AUTH_TOKEN_KEY, newToken);
      } else {
        localStorage.removeItem(AUTH_TOKEN_KEY);
      }
    }
    setTokenState(newToken);
  }, []);

  const {
    data: userData,
    isLoading: userLoading,
    isError: meError,
    refetch: refetchUser,
  } = useQuery({
    queryKey: ["auth", "me", effectiveToken],
    queryFn: async () => {
      if (!effectiveToken) return null;
      const res = await getMe(effectiveToken);
      return res.data;
    },
    enabled: !!effectiveToken,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  useEffect(() => {
    if (effectiveToken && meError && typeof window !== "undefined") {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      setTokenState(null);
    }
  }, [effectiveToken, meError]);

  const logout = useCallback(() => {
    setToken(null);
    setTokenState(null);
    queryClient.setQueryData(["auth", "me", null], null);
    queryClient.removeQueries({ queryKey: ["auth", "me"] });
  }, [queryClient, setToken]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: userData ?? null,
      token: effectiveToken,
      isLoading: !!effectiveToken && userLoading,
      isAuthenticated: !!effectiveToken && !!userData,
      setToken,
      logout,
      refetchUser,
    }),
    [effectiveToken, userData, userLoading, setToken, logout, refetchUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
