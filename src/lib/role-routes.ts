import type { UserRole } from "@/services/authService";

export const DASHBOARD_BY_ROLE: Record<UserRole, "/admin" | "/faculty" | "/student"> = {
  Admin: "/admin",
  Faculty: "/faculty",
  Student: "/student",
};

export function dashboardFor(role: UserRole | undefined | null) {
  if (!role) return "/login" as const;
  return DASHBOARD_BY_ROLE[role];
}
