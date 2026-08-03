import { apiFetch, setAuthToken } from "./api";

export type UserRole = "Admin" | "Faculty" | "Student";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  initials: string;
  organization: string;
}

export interface LoginPayload {
  email: string;
  password: string;
  role: UserRole;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export const authService = {
  async login({ email, password, role }: LoginPayload): Promise<LoginResponse> {
    const res = await apiFetch<LoginResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password, role }),
    });
    setAuthToken(res.token);
    if (typeof window !== "undefined") {
      localStorage.setItem("edusched.user", JSON.stringify(res.user));
    }
    return res;
  },

  async logout(): Promise<void> {
    setAuthToken(null);
    if (typeof window !== "undefined") localStorage.removeItem("edusched.user");
  },

  async forgotPassword(email: string): Promise<{ ok: true; email: string }> {
    return apiFetch<{ ok: true; email: string }>("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
  },

  restoreSession(): AuthUser | null {
    if (typeof window === "undefined") return null;
    const raw = localStorage.getItem("edusched.user");
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  },
};
