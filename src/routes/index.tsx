import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { dashboardFor } from "@/lib/role-routes";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EduScheduler" },
      { name: "description", content: "Academic operations platform — sign in to view your dashboard." },
    ],
  }),
  component: IndexRedirect,
});

function IndexRedirect() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) navigate({ to: "/login" });
    else navigate({ to: dashboardFor(user?.role) });
  }, [isAuthenticated, isLoading, user, navigate]);

  return (
    <div className="min-h-screen grid place-items-center bg-background text-sm text-muted-foreground">
      Routing to your dashboard…
    </div>
  );
}
