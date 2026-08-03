import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  CalendarClock,
  Users,
  DoorOpen,
  AlertTriangle,
  TrendingUp,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { AppLayout } from "@/layouts/AppLayout";
import { StatCard, SectionHeader, Pill } from "@/components/ui-bits";
import { TimetableGrid } from "@/components/scheduler/TimetableGrid";
import { FACULTY, CLASSROOMS, SCHEDULE } from "@/lib/mock-data";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard — EduScheduler" },
      { name: "description", content: "Timetable, faculty, classrooms, analytics and scheduling controls." },
    ],
  }),
  component: AdminDashboard,
});

function AdminDashboard() {
  const utilization = Math.round(
    (CLASSROOMS.reduce((a, r) => a + r.utilization, 0) / CLASSROOMS.length) * 100
  );
  const availableFaculty = FACULTY.filter((f) => f.availability > 0.6).length;

  return (
    <AppLayout roles={["Admin"]}>
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-end justify-between gap-3 mb-6"
      >
        <div>
          <div className="text-xs text-muted-foreground">Welcome back</div>
          <h1 className="text-2xl font-semibold tracking-tight">Good morning, Admin</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Here's how your campus schedule looks today.
          </p>
        </div>
        <Link
          to={"/timetable" as "/"}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
        >
          <Sparkles className="h-4 w-4" /> Generate schedule
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Classes today" value={SCHEDULE.filter((e) => e.day === "Mon").length} hint="Across all sections" icon={<CalendarClock className="h-5 w-5" />} tone="primary" />
        <StatCard label="Faculty available" value={`${availableFaculty}/${FACULTY.length}`} hint="With open slots this week" icon={<Users className="h-5 w-5" />} tone="secondary" />
        <StatCard label="Room utilization" value={`${utilization}%`} hint="Weekly average" icon={<DoorOpen className="h-5 w-5" />} tone="accent" />
        <StatCard label="Conflicts" value={2} hint="Needs your review" icon={<AlertTriangle className="h-5 w-5" />} tone="muted" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <div>
            <SectionHeader
              title="This week's timetable"
              description="Hover any slot for details. Conflicts are highlighted."
              actions={
                <Link to={"/timetable" as "/"} className="text-xs font-medium text-primary inline-flex items-center gap-1 hover:underline">
                  Open scheduler <ArrowUpRight className="h-3 w-3" />
                </Link>
              }
            />
            <TimetableGrid />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Link to={"/faculty-management" as "/"} className="surface-card surface-card-hover p-4">
              <div className="text-xs text-muted-foreground">Manage</div>
              <div className="mt-1 font-semibold tracking-tight">Faculty</div>
              <div className="text-xs text-muted-foreground mt-1">Workload & assignments</div>
            </Link>
            <Link to={"/classrooms" as "/"} className="surface-card surface-card-hover p-4">
              <div className="text-xs text-muted-foreground">Allocate</div>
              <div className="mt-1 font-semibold tracking-tight">Classrooms</div>
              <div className="text-xs text-muted-foreground mt-1">Capacity & utilization</div>
            </Link>
            <Link to={"/analytics" as "/"} className="surface-card surface-card-hover p-4">
              <div className="text-xs text-muted-foreground">Review</div>
              <div className="mt-1 font-semibold tracking-tight">Analytics</div>
              <div className="text-xs text-muted-foreground mt-1">Trends & insights</div>
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          <div className="surface-card p-5">
            <SectionHeader title="Upcoming conflicts" description="Auto-detected from current schedule" />
            <ul className="space-y-3">
              {[
                { label: "Dr. Priya Shah double-booked", detail: "Wed · 10:50 — CSE-A & CSE-B", tone: "warning" as const },
                { label: "Lab A capacity exceeded", detail: "Fri · 12:00 — Algorithms Lab", tone: "warning" as const },
              ].map((c) => (
                <li key={c.label} className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="mt-0.5 grid h-7 w-7 place-items-center rounded-md bg-accent/15 text-accent">
                    <AlertTriangle className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{c.label}</div>
                    <div className="text-xs text-muted-foreground">{c.detail}</div>
                  </div>
                  <Pill tone={c.tone}>Review</Pill>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card p-5">
            <SectionHeader title="Recent activity" />
            <ul className="space-y-3 text-sm">
              {[
                { icon: CheckCircle2, txt: "Schedule generated for CSE-A, Sem 3", t: "2h ago" },
                { icon: Users, txt: "Prof. Marcus Lin assigned to PHY210", t: "5h ago" },
                { icon: TrendingUp, txt: "Room utilization up 6% week-over-week", t: "1d ago" },
              ].map((a) => (
                <li key={a.txt} className="flex items-start gap-3">
                  <div className="grid h-7 w-7 place-items-center rounded-md bg-muted text-muted-foreground">
                    <a.icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex-1">
                    <div>{a.txt}</div>
                    <div className="text-xs text-muted-foreground">{a.t}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
