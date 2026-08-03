import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  Sparkles,
  Filter,
  Plus,
  ShieldCheck,
  AlertTriangle,
  Calendar,
  Loader2,
} from "lucide-react";
import { AppLayout } from "@/layouts/AppLayout";
import { SectionHeader, Pill, StatCard } from "@/components/ui-bits";
import { TimetableGrid } from "@/components/scheduler/TimetableGrid";
import { CLASS_GROUPS, CLASSROOMS, FACULTY, SUBJECTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/timetable")({
  head: () => ({
    meta: [
      { title: "Timetable Scheduler — EduScheduler" },
      { name: "description", content: "Smart scheduling workspace: generate conflict-free timetables across faculty, rooms and class groups." },
    ],
  }),
  component: TimetablePage,
});

type View = "class" | "faculty" | "room";

function TimetablePage() {
  const [view, setView] = useState<View>("class");
  const [classId, setClassId] = useState(CLASS_GROUPS[0].id);
  const [facultyId, setFacultyId] = useState(FACULTY[0].id);
  const [roomId, setRoomId] = useState(CLASSROOMS[0].id);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const generate = () => {
    setGenerating(true);
    setGenerated(false);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 1400);
  };

  return (
    <AppLayout>
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-6 min-w-0">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="text-xs text-muted-foreground">Scheduling control center</div>
              <h2 className="text-xl font-semibold tracking-tight">Timetable Generator</h2>
            </div>
            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-lg border border-border bg-card p-1 text-xs">
                {(["class", "faculty", "room"] as View[]).map((v) => (
                  <button
                    key={v}
                    onClick={() => setView(v)}
                    className={cn(
                      "px-3 py-1.5 rounded-md capitalize transition-colors font-medium",
                      view === v
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {v} view
                  </button>
                ))}
              </div>
              <button className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs hover:bg-muted">
                <Filter className="h-3.5 w-3.5" /> Filters
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {view === "class" && (
              <select
                value={classId}
                onChange={(e) => setClassId(e.target.value)}
                className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm"
              >
                {CLASS_GROUPS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} · Sem {c.semester}
                  </option>
                ))}
              </select>
            )}
            {view === "faculty" && (
              <select
                value={facultyId}
                onChange={(e) => setFacultyId(e.target.value)}
                className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm"
              >
                {FACULTY.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name} — {f.department}
                  </option>
                ))}
              </select>
            )}
            {view === "room" && (
              <select
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm"
              >
                {CLASSROOMS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} · {r.building}
                  </option>
                ))}
              </select>
            )}
            <Pill tone="success">
              <ShieldCheck className="h-3 w-3 mr-1" /> Live constraints
            </Pill>
            {generated && <Pill tone="primary">Schedule regenerated</Pill>}
          </div>

          <TimetableGrid
            filter={
              view === "faculty"
                ? { facultyId }
                : view === "room"
                  ? { classroomId: roomId }
                  : undefined
            }
          />
        </div>

        <aside className="space-y-4">
          <motion.div
            whileHover={{ y: -2 }}
            className="surface-card p-5 bg-gradient-to-br from-primary/8 to-accent/8"
          >
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Sparkles className="h-4 w-4 text-accent" /> Auto-scheduler
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Solves faculty, room and subject-hour constraints in seconds.
            </p>
            <button
              onClick={generate}
              disabled={generating}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-70"
            >
              {generating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Solving constraints…
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" /> Generate Schedule
                </>
              )}
            </button>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              {[
                { l: "Faculty", v: FACULTY.length },
                { l: "Rooms", v: CLASSROOMS.length },
                { l: "Subjects", v: SUBJECTS.length },
              ].map((s) => (
                <div key={s.l} className="rounded-md bg-background/60 py-2">
                  <div className="text-sm font-semibold">{s.v}</div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <StatCard
            label="Conflicts detected"
            value={2}
            hint="Auto-resolvable"
            icon={<AlertTriangle className="h-5 w-5" />}
            tone="accent"
          />
          <StatCard
            label="Working days"
            value="Mon – Sat"
            hint="9:00 – 16:15"
            icon={<Calendar className="h-5 w-5" />}
            tone="secondary"
          />

          <div className="surface-card p-5">
            <SectionHeader
              title="Constraints"
              description="Active rules for solver"
            />
            <ul className="space-y-2 text-sm">
              {[
                "No faculty overlap across class groups",
                "Lab subjects require Lab-type rooms",
                "Max 4 consecutive hours per faculty",
                "Break: 11:40, Lunch: 13:45",
                "Respect weekly subject hours",
              ].map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 mt-0.5 text-secondary" />
                  <span className="text-muted-foreground">{r}</span>
                </li>
              ))}
            </ul>
            <button className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-border px-3 py-2 text-xs text-muted-foreground hover:border-primary hover:text-primary">
              <Plus className="h-3.5 w-3.5" /> Add constraint
            </button>
          </div>
        </aside>
      </div>
    </AppLayout>
  );
}
