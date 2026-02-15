import { api } from "./api";

export type User = {
  id: string;
  email: string;
  name: string;
  role: "admin" | "editor";
};

export type LoginResponse = {
  data: {
    token: string;
    user: User;
  };
};

export type MeResponse = {
  data: User;
};

export async function login(email: string, password: string): Promise<LoginResponse> {
  return api<LoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function getMe(token: string): Promise<MeResponse> {
  return api<MeResponse>("/auth/me", { token });
}
