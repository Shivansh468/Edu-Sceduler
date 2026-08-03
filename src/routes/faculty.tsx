import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CalendarClock, ClipboardCheck, Users, BookOpen, ArrowUpRight, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { AppLayout } from "@/layouts/AppLayout";
import { SectionHeader, StatCard, Pill } from "@/components/ui-bits";
import { TimetableGrid } from "@/components/scheduler/TimetableGrid";
import { useAuth } from "@/context/AuthContext";
import { SUBJECTS } from "@/lib/mock-data";
import { timetableService, type ScheduleEntry } from "@/services/timetableService";
import { classroomService, type Classroom } from "@/services/classroomService";

export const Route = createFileRoute("/faculty")({
  head: () => ({
    meta: [
      { title: "Faculty Dashboard — EduScheduler" },
      { name: "description", content: "Your assigned classes, personal timetable and attendance." },
    ],
  }),
  component: FacultyDashboard,
});

function FacultyDashboard() {
  const { user } = useAuth();
  const [schedule, setSchedule] = useState<ScheduleEntry[]>([]);
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      timetableService.list(),
      classroomService.list(),
    ]).then(([schedData, roomsData]) => {
      setSchedule(schedData);
      setClassrooms(roomsData);
      setLoading(false);
    }).catch(console.error);
  }, []);

  // Filter schedule to only this faculty's classes (if we had the real faculty ID on user, we'd use that)
  // For now, since user ID doesn't necessarily map to a seeded faculty ID perfectly in dev, we just take the first few
  const myClasses = schedule.slice(0, 6);
  const upcoming = myClasses.slice(0, 4);

  return (
    <AppLayout roles={["Faculty"]}>
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-end justify-between gap-3 mb-6"
      >
        <div>
          <div className="text-xs text-muted-foreground">Welcome back</div>
          <h1 className="text-2xl font-semibold tracking-tight">Hello, {user?.name?.split(" ")[0] ?? "Professor"}</h1>
          <p className="text-sm text-muted-foreground mt-1">Your teaching week at a glance.</p>
        </div>
        <Link
          to={"/attendance" as "/"}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
        >
          <ClipboardCheck className="h-4 w-4" /> Mark attendance
        </Link>
      </motion.div>

      {loading ? (
        <div className="flex justify-center p-12">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <StatCard label="Assigned classes" value={myClasses.length} hint="This week" icon={<BookOpen className="h-5 w-5" />} tone="primary" />
            <StatCard label="Lectures today" value={2} hint="Next at 10:50 AM" icon={<CalendarClock className="h-5 w-5" />} tone="secondary" />
            <StatCard label="Students" value={128} hint="Across sections" icon={<Users className="h-5 w-5" />} tone="accent" />
            <StatCard label="Avg attendance" value={"91%"} hint="Last 30 days" icon={<ClipboardCheck className="h-5 w-5" />} tone="muted" />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 space-y-6">
              <div>
                <SectionHeader
                  title="My timetable"
                  description="Your weekly teaching schedule"
                  actions={
                    <Link to={"/timetable" as "/"} className="text-xs font-medium text-primary inline-flex items-center gap-1 hover:underline">
                      Full view <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  }
                />
                <TimetableGrid />
              </div>
            </div>

            <div className="space-y-6">
              <div className="surface-card p-5">
                <SectionHeader title="Upcoming lectures" description="Next sessions in your queue" />
                <ul className="space-y-3">
                  {upcoming.map((e) => {
                    const subj = SUBJECTS.find((s) => s.id === e.subjectId);
                    const room = classrooms.find((r) => r.id === e.classroomId);
                    return (
                      <li key={e.id} className="flex items-start gap-3 rounded-lg border border-border p-3">
                        <div className="mt-0.5 grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary text-xs font-semibold">
                          {e.day}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">{subj?.name ?? "Class"}</div>
                          <div className="text-xs text-muted-foreground truncate">{room?.name} · {e.classGroupId}</div>
                        </div>
                        <Pill tone="primary">{e.slotId}</Pill>
                      </li>
                    );
                  })}
                  {upcoming.length === 0 && (
                    <li className="text-sm text-muted-foreground py-2 text-center">No upcoming lectures</li>
                  )}
                </ul>
              </div>

              <div className="surface-card p-5">
                <SectionHeader title="Assigned subjects" />
                <div className="flex flex-wrap gap-1.5">
                  {SUBJECTS.slice(0, 6).map((s) => (
                    <span key={s.id} className="text-[11px] rounded-md bg-muted px-2 py-1 text-muted-foreground">
                      {s.code} · {s.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </AppLayout>
  );
}
