const API_BASE =
  typeof window !== "undefined"
    ? (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api")
    : process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export type ApiError = {
  error: true;
  message: string;
  details?: unknown;
};

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("auth_token");
}

export async function api<T>(
  path: string,
  options: RequestInit & { token?: string | null } = {}
): Promise<T> {
  const { token: tokenOverride, ...fetchOptions } = options;
  const token = tokenOverride !== undefined ? tokenOverride : getToken();
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(fetchOptions.headers as Record<string, string>),
  };
  if (token) {
    (headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...fetchOptions,
    headers,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const err: ApiError = {
      error: true,
      message: (data as ApiError).message || res.statusText || "Request failed",
      details: (data as ApiError).details,
    };
    throw err;
  }

  return data as T;
}
