import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CalendarClock, ClipboardCheck, Megaphone, BookOpen, ArrowUpRight } from "lucide-react";
import { AppLayout } from "@/layouts/AppLayout";
import { SectionHeader, StatCard, Pill } from "@/components/ui-bits";
import { TimetableGrid } from "@/components/scheduler/TimetableGrid";
import { useAuth } from "@/context/AuthContext";
import { SCHEDULE, SUBJECTS, CLASSROOMS } from "@/lib/mock-data";

export const Route = createFileRoute("/student")({
  head: () => ({
    meta: [
      { title: "Student Dashboard — EduScheduler" },
      { name: "description", content: "Your class timetable, attendance and announcements." },
    ],
  }),
  component: StudentDashboard,
});

const ANNOUNCEMENTS = [
  { title: "Mid-term schedule released", detail: "Exams begin Mar 18. Check the timetable.", tag: "Academics" },
  { title: "Library hours extended", detail: "Open till 10 PM during exam week.", tag: "Campus" },
  { title: "Career fair — Friday", detail: "Auditorium · 11:00 AM onwards.", tag: "Events" },
];

function StudentDashboard() {
  const { user } = useAuth();
  const today = SCHEDULE.filter((e) => e.day === "Mon").slice(0, 5);

  return (
    <AppLayout roles={["Student"]}>
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-end justify-between gap-3 mb-6"
      >
        <div>
          <div className="text-xs text-muted-foreground">Welcome back</div>
          <h1 className="text-2xl font-semibold tracking-tight">Hi, {user?.name?.split(" ")[0] ?? "Student"}</h1>
          <p className="text-sm text-muted-foreground mt-1">Here's what your week looks like.</p>
        </div>
        <Link
          to={"/timetable" as "/"}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
        >
          <CalendarClock className="h-4 w-4" /> Full timetable
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Classes today" value={today.length} hint="Mon schedule" icon={<CalendarClock className="h-5 w-5" />} tone="primary" />
        <StatCard label="Attendance" value={"92%"} hint="Semester average" icon={<ClipboardCheck className="h-5 w-5" />} tone="secondary" />
        <StatCard label="Subjects" value={SUBJECTS.length} hint="This semester" icon={<BookOpen className="h-5 w-5" />} tone="accent" />
        <StatCard label="New announcements" value={ANNOUNCEMENTS.length} hint="This week" icon={<Megaphone className="h-5 w-5" />} tone="muted" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <div>
            <SectionHeader
              title="Class timetable"
              description="Your weekly schedule"
              actions={
                <Link to={"/timetable" as "/"} className="text-xs font-medium text-primary inline-flex items-center gap-1 hover:underline">
                  Open <ArrowUpRight className="h-3 w-3" />
                </Link>
              }
            />
            <TimetableGrid />
          </div>
        </div>

        <div className="space-y-6">
          <div className="surface-card p-5">
            <SectionHeader title="Today's schedule" description="Monday" />
            <ul className="space-y-3">
              {today.map((e) => {
                const subj = SUBJECTS.find((s) => s.id === e.subjectId);
                const room = CLASSROOMS.find((r) => r.id === e.classroomId);
                return (
                  <li key={e.id} className="flex items-center gap-3 rounded-lg border border-border p-3">
                    <Pill tone="primary">{e.slotId}</Pill>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{subj?.name ?? "Class"}</div>
                      <div className="text-xs text-muted-foreground truncate">{room?.name}</div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="surface-card p-5">
            <SectionHeader title="Announcements" description="Latest updates from campus" />
            <ul className="space-y-3">
              {ANNOUNCEMENTS.map((a) => (
                <li key={a.title} className="rounded-lg border border-border p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-sm font-medium">{a.title}</div>
                    <Pill tone="accent">{a.tag}</Pill>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{a.detail}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card p-5">
            <SectionHeader title="Attendance overview" />
            <div className="space-y-3">
              {[
                { name: "Algorithms", pct: 95 },
                { name: "Databases", pct: 88 },
                { name: "Networks", pct: 92 },
                { name: "Linear Algebra", pct: 83 },
              ].map((d) => (
                <div key={d.name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium">{d.name}</span>
                    <span className="text-muted-foreground">{d.pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${d.pct}%` }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="h-full bg-secondary rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
