import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Plus, Mail, Search, Filter, Loader2 } from "lucide-react";
import { AppLayout } from "@/layouts/AppLayout";
import { SectionHeader, Pill } from "@/components/ui-bits";
import { facultyService, type Faculty } from "@/services/facultyService";
import { SUBJECTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/faculty-management")({
  head: () => ({
    meta: [
      { title: "Faculty Management — EduScheduler" },
      { name: "description", content: "Manage faculty, subjects, departments and weekly workload." },
    ],
  }),
  component: FacultyManagementPage,
});

function FacultyManagementPage() {
  const [facultyList, setFacultyList] = useState<Faculty[]>([]);
  const [loading, setLoading] = useState(true);
  const [dept, setDept] = useState("All");
  const [q, setQ] = useState("");

  useEffect(() => {
    facultyService.list().then((data) => {
      setFacultyList(data);
      setLoading(false);
    }).catch((err) => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  const DEPTS = ["All", ...Array.from(new Set(facultyList.map((f) => f.department)))];

  const filtered = facultyList.filter(
    (f) =>
      (dept === "All" || f.department === dept) &&
      (f.name.toLowerCase().includes(q.toLowerCase()) ||
        f.email.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <AppLayout roles={["Admin"]}>
      <SectionHeader
        title="Faculty"
        description={loading ? "Loading..." : `${facultyList.length} members across ${DEPTS.length - 1} departments`}
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            <Plus className="h-4 w-4" /> Add faculty
          </button>
        }
      />

      <div className="flex flex-wrap items-center gap-2 mb-5">
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-sm w-full sm:w-72">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search faculty..."
            className="bg-transparent outline-none flex-1"
          />
        </div>
        <div className="flex items-center gap-1 overflow-x-auto">
          <Filter className="h-3.5 w-3.5 text-muted-foreground mr-1" />
          {DEPTS.map((d) => (
            <button
              key={d}
              onClick={() => setDept(d)}
              className={cn(
                "rounded-full px-3 py-1 text-xs whitespace-nowrap border transition-colors",
                dept === d
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center p-12">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((f, i) => {
            const maxLoad = f.maxLoad || 20;
            const weeklyLoad = f.weeklyLoad || 0;
            const load = (weeklyLoad / maxLoad) * 100;
            const tone = load > 90 ? "warning" : load > 70 ? "accent" : "success";
            return (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="surface-card surface-card-hover p-5"
              >
                <div className="flex items-start gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary/15 text-primary grid place-items-center font-semibold">
                    {f.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold tracking-tight">{f.name}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1 truncate">
                      <Mail className="h-3 w-3" /> {f.email}
                    </div>
                  </div>
                  <Pill tone="muted">{f.department}</Pill>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Weekly workload</span>
                    <span className="font-medium">
                      {weeklyLoad}/{maxLoad} hrs
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${load}%` }}
                      transition={{ duration: 0.5 }}
                      className={cn(
                        "h-full rounded-full",
                        load > 90 ? "bg-[color:var(--warning)]" : load > 70 ? "bg-accent" : "bg-secondary"
                      )}
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {(f.subjects || []).map((sid) => {
                    const s = SUBJECTS.find((x) => x.id === sid);
                    return (
                      <span
                        key={sid}
                        className="text-[11px] rounded-md bg-muted px-2 py-0.5 text-muted-foreground"
                      >
                        {s ? s.code : sid}
                      </span>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-center justify-between text-xs">
                  <Pill tone={tone}>
                    {Math.round((f.availability ?? 1) * 100)}% available
                  </Pill>
                  <button className="text-primary hover:underline font-medium">View schedule →</button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </AppLayout>
  );
}
