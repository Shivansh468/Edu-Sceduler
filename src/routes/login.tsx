import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { GraduationCap, ShieldCheck, Sparkles, ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import type { UserRole } from "@/services/authService";
import { dashboardFor } from "@/lib/role-routes";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — EduScheduler" },
      { name: "description", content: "Sign in to EduScheduler as Admin, Faculty or Student." },
    ],
  }),
  component: LoginPage,
});

const ROLES = ["Admin", "Faculty", "Student"] as const satisfies readonly UserRole[];
type Role = (typeof ROLES)[number];

function LoginPage() {
  const [role, setRole] = useState<Role>("Admin");
  const [email, setEmail] = useState("admin@school.edu");
  const [password, setPassword] = useState("password");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { login, isAuthenticated, user } = useAuth();

  useEffect(() => {
    setEmail(`${role.toLowerCase()}@school.edu`);
  }, [role]);


  useEffect(() => {
    if (isAuthenticated && user) navigate({ to: dashboardFor(user.role) });
  }, [isAuthenticated, user, navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const u = await login(email, password, role);
      navigate({ to: dashboardFor(u.role) });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setSubmitting(false);
    }
  }


  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      <div className="relative hidden lg:flex flex-col justify-between p-12 overflow-hidden bg-gradient-to-br from-primary/15 via-background to-secondary/15">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-primary text-primary-foreground grid place-items-center">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="font-semibold tracking-tight">EduScheduler</div>
        </div>

        <div className="relative">
          {/* Abstract academic pattern */}
          <div className="grid grid-cols-6 gap-2 max-w-md">
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.02 }}
                className={cn(
                  "aspect-square rounded-md",
                  i % 7 === 0
                    ? "bg-primary/60"
                    : i % 5 === 0
                      ? "bg-accent/50"
                      : i % 3 === 0
                        ? "bg-secondary/40"
                        : "bg-muted"
                )}
              />
            ))}
          </div>
          <h2 className="mt-10 text-3xl font-semibold tracking-tight max-w-md leading-tight">
            Conflict-free timetables, in seconds.
          </h2>
          <p className="mt-3 text-muted-foreground max-w-md">
            EduScheduler helps administrators orchestrate faculty, classrooms and class
            groups with calm precision.
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5" /> Role-based access</span>
          <span className="inline-flex items-center gap-1"><Sparkles className="h-3.5 w-3.5" /> Auto-scheduler</span>
        </div>
      </div>

      <div className="flex items-center justify-center p-6 md:p-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          <div className="text-xs text-muted-foreground">Welcome back</div>
          <h1 className="text-2xl font-semibold tracking-tight mt-1">Sign in to your workspace</h1>

          <div className="mt-6 inline-flex w-full rounded-lg border border-border bg-card p-1 text-xs">
            {ROLES.map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={cn(
                  "flex-1 rounded-md py-1.5 font-medium transition-colors",
                  role === r ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {r}
              </button>
            ))}
          </div>

          <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            {error && (
              <div className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Signing in…
                </>
              ) : (
                <>
                  Continue as {role} <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-4 flex items-center justify-between text-xs">
            <Link to="/forgot-password" className="text-primary hover:underline">
              Forgot password?
            </Link>
            <span className="text-muted-foreground">Node.js | Prisma </span>
          </div>

          <div className="mt-6 text-xs text-muted-foreground text-center">
            By signing in you agree to the Acceptable Use Policy.
          </div>
        </motion.div>
      </div>
    </div>
  );
}
