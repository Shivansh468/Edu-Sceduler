import { useEffect, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/context/AuthContext";
import type { UserRole } from "@/services/authService";
import { dashboardFor } from "@/lib/role-routes";

export function AuthGuard({
  children,
  roles,
}: {
  children: ReactNode;
  roles?: UserRole[];
}) {
  const { user, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) {
      navigate({ to: "/login" });
    } else if (roles && user && !roles.includes(user.role)) {
      // Send the user to their own dashboard instead
      navigate({ to: dashboardFor(user.role) });
    }
  }, [isAuthenticated, isLoading, user, roles, navigate]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen grid place-items-center bg-background text-sm text-muted-foreground">
        Loading your workspace…
      </div>
    );
  }
  if (roles && user && !roles.includes(user.role)) {
    return (
      <div className="min-h-screen grid place-items-center bg-background text-sm text-muted-foreground">
        Redirecting…
      </div>
    );
  }
  return <>{children}</>;
}
