import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Clock } from "lucide-react";
import { AppLayout } from "@/layouts/AppLayout";
import { SectionHeader, StatCard, Pill } from "@/components/ui-bits";
import { CLASS_GROUPS, FACULTY } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/attendance")({
  head: () => ({
    meta: [
      { title: "Attendance — EduScheduler" },
      { name: "description", content: "Daily attendance tracking, linked to live timetable." },
    ],
  }),
  component: AttendancePage,
});

const STUDENTS = [
  { id: 1, name: "Aarav Mehta", roll: "CS-2301", status: "present" },
  { id: 2, name: "Maya Kapoor", roll: "CS-2302", status: "present" },
  { id: 3, name: "Ishaan Verma", roll: "CS-2303", status: "absent" },
  { id: 4, name: "Riya Sen", roll: "CS-2304", status: "present" },
  { id: 5, name: "Kabir Joshi", roll: "CS-2305", status: "late" },
  { id: 6, name: "Anaya Patel", roll: "CS-2306", status: "present" },
  { id: 7, name: "Vihaan Iyer", roll: "CS-2307", status: "present" },
  { id: 8, name: "Sara Khan", roll: "CS-2308", status: "absent" },
] as const;

function AttendancePage() {
  return (
    <AppLayout>
      <SectionHeader
        title="Attendance"
        description="Today · Mon 09:00 — Linear Algebra · CSE-A"
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard
          label="Present"
          value="5/8"
          icon={<CheckCircle2 className="h-5 w-5" />}
          tone="secondary"
        />
        <StatCard
          label="Absent"
          value={2}
          icon={<XCircle className="h-5 w-5" />}
          tone="accent"
        />
        <StatCard
          label="Late"
          value={1}
          icon={<Clock className="h-5 w-5" />}
          tone="muted"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
        <div className="surface-card overflow-hidden">
          <div className="px-5 py-3 border-b border-border flex items-center justify-between">
            <div className="font-semibold">Student roster</div>
            <select className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm">
              {CLASS_GROUPS.map((c) => (
                <option key={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <ul>
            {STUDENTS.map((s, i) => (
              <motion.li
                key={s.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center gap-3 px-5 py-3 border-b border-border last:border-b-0 hover:bg-muted/30"
              >
                <div className="h-9 w-9 rounded-full bg-muted text-muted-foreground grid place-items-center text-xs font-semibold">
                  {s.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{s.name}</div>
                  <div className="text-xs text-muted-foreground">{s.roll}</div>
                </div>
                <div className="flex gap-1">
                  {(["present", "absent", "late"] as const).map((opt) => (
                    <button
                      key={opt}
                      className={cn(
                        "rounded-md px-2.5 py-1 text-[11px] font-medium capitalize transition-colors border",
                        s.status === opt
                          ? opt === "present"
                            ? "bg-secondary/20 text-secondary border-secondary/30"
                            : opt === "absent"
                              ? "bg-destructive/15 text-destructive border-destructive/30"
                              : "bg-accent/20 text-accent border-accent/30"
                          : "border-border text-muted-foreground hover:bg-muted"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="surface-card p-5">
          <SectionHeader title="Faculty attendance" description="This week" />
          <ul className="space-y-3">
            {FACULTY.slice(0, 5).map((f) => {
              const pct = Math.round(70 + f.availability * 25);
              return (
                <li key={f.id} className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/15 text-primary grid place-items-center text-xs font-semibold">
                    {f.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{f.name}</div>
                    <div className="h-1 mt-1 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  <Pill tone={pct > 85 ? "success" : "warning"}>{pct}%</Pill>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </AppLayout>
  );
}
