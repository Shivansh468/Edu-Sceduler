import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  CalendarRange,
  Users,
  DoorOpen,
  GraduationCap,
  ClipboardCheck,
  BarChart3,
  Settings,
  GraduationCap as Logo,
  Sun,
  Moon,
  Bell,
  Search,
  Sparkles,
  LogOut,
  Megaphone,
} from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { AuthGuard } from "@/components/common/AuthGuard";
import { dashboardFor } from "@/lib/role-routes";
import type { ReactNode } from "react";
import type { UserRole } from "@/services/authService";

type NavItem = { to: string; label: string; icon: typeof LayoutDashboard; exact?: boolean; roles?: UserRole[] };

const NAV_BY_ROLE: Record<UserRole, NavItem[]> = {
  Admin: [
    { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
    { to: "/timetable", label: "Timetable", icon: CalendarRange },
    { to: "/faculty-management", label: "Faculty", icon: Users },
    { to: "/classrooms", label: "Classrooms", icon: DoorOpen },
    { to: "/students", label: "Students", icon: GraduationCap },
    { to: "/attendance", label: "Attendance", icon: ClipboardCheck },
    { to: "/analytics", label: "Analytics", icon: BarChart3 },
    { to: "/settings", label: "Settings", icon: Settings },
  ],
  Faculty: [
    { to: "/faculty", label: "Dashboard", icon: LayoutDashboard, exact: true },
    { to: "/timetable", label: "My Timetable", icon: CalendarRange },
    { to: "/classrooms", label: "Classrooms", icon: DoorOpen },
    { to: "/students", label: "Students", icon: GraduationCap },
    { to: "/attendance", label: "Attendance", icon: ClipboardCheck },
    { to: "/settings", label: "Settings", icon: Settings },
  ],
  Student: [
    { to: "/student", label: "Dashboard", icon: LayoutDashboard, exact: true },
    { to: "/timetable", label: "Class Timetable", icon: CalendarRange },
    { to: "/attendance", label: "Attendance", icon: ClipboardCheck },
    { to: "/settings", label: "Settings", icon: Settings },
  ],
};

// Hint for unused icon
void Megaphone;

export function AppLayout({ children, roles }: { children: ReactNode; roles?: UserRole[] }) {
  return (
    <AuthGuard roles={roles}>
      <AppShell>{children}</AppShell>
    </AuthGuard>
  );
}

function AppShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();
  const role: UserRole = user?.role ?? "Admin";
  const nav = NAV_BY_ROLE[role];
  const current = nav.find((n) => (n.exact ? path === n.to : path.startsWith(n.to)));

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
        <div className="flex items-center gap-2.5 px-5 h-16 border-b border-sidebar-border">
          <div className="h-9 w-9 rounded-xl bg-primary/15 text-primary grid place-items-center">
            <Logo className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="font-semibold tracking-tight">EduScheduler</div>
            <div className="text-xs text-muted-foreground">{role} workspace</div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-0.5">
          <div className="px-2 py-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            {role === "Admin" ? "Operations" : role === "Faculty" ? "Teaching" : "Learning"}
          </div>
          {nav.map((item) => {
            const active = item.exact ? path === item.to : path.startsWith(item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to as "/"}
                className={cn(
                  "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon className="h-4 w-4 shrink-0 opacity-80" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {role === "Admin" && (
          <div className="m-3 rounded-xl border border-sidebar-border bg-sidebar-accent/40 p-4">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Sparkles className="h-4 w-4 text-accent" />
              Auto-generate
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Build a conflict-free timetable in seconds.
            </p>
            <Link
              to={"/timetable" as "/"}
              className="mt-3 inline-flex w-full items-center justify-center rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Open scheduler
            </Link>
          </div>
        )}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-border bg-background/85 backdrop-blur px-4 md:px-8">
          <div>
            <div className="text-xs text-muted-foreground">{role}</div>
            <h1 className="text-base md:text-lg font-semibold tracking-tight">
              {current?.label ?? "EduScheduler"}
            </h1>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground w-72">
              <Search className="h-4 w-4" />
              <input
                placeholder="Search…"
                className="bg-transparent outline-none flex-1 text-foreground placeholder:text-muted-foreground"
              />
              <kbd className="rounded border border-border px-1.5 py-0.5 text-[10px]">⌘K</kbd>
            </div>
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-card hover:bg-muted transition-colors"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              aria-label="Notifications"
              className="relative grid h-9 w-9 place-items-center rounded-lg border border-border bg-card hover:bg-muted transition-colors"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
            </button>
            <Link
              to={dashboardFor(user?.role)}
              className="ml-1 flex items-center gap-2 rounded-lg border border-border bg-card pl-1 pr-2 py-1 hover:bg-muted transition-colors"
            >
              <div className="h-7 w-7 rounded-md bg-secondary/20 text-secondary grid place-items-center text-xs font-semibold">
                {user?.initials ?? "AD"}
              </div>
              <div className="hidden md:block leading-tight">
                <div className="text-xs font-semibold">{user?.name ?? "Admin"}</div>
                <div className="text-[10px] text-muted-foreground">{user?.role} · {user?.organization ?? "Greenwood College"}</div>
              </div>
            </Link>
            <button
              onClick={() => logout()}
              aria-label="Sign out"
              title="Sign out"
              className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </header>

        <main className="flex-1 min-w-0 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
