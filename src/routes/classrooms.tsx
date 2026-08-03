import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Plus, MapPin, Users, FlaskConical, Presentation, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { AppLayout } from "@/layouts/AppLayout";
import { SectionHeader, Pill } from "@/components/ui-bits";
import { classroomService, type Classroom } from "@/services/classroomService";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/classrooms")({
  head: () => ({
    meta: [
      { title: "Classrooms — EduScheduler" },
      { name: "description", content: "Manage rooms, labs and seminar halls with capacity and utilization metrics." },
    ],
  }),
  component: ClassroomsPage,
});

const ICONS = {
  lecture: Presentation,
  lab: FlaskConical,
  seminar: Users,
};

function ClassroomsPage() {
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    classroomService.list().then((data) => {
      setClassrooms(data);
      setLoading(false);
    }).catch((err) => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  return (
    <AppLayout>
      <SectionHeader
        title="Classrooms & Labs"
        description={loading ? "Loading..." : `${classrooms.length} spaces across 3 buildings`}
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            <Plus className="h-4 w-4" /> Add room
          </button>
        }
      />

      {loading ? (
        <div className="flex justify-center p-12">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {classrooms.map((r, i) => {
            const Icon = ICONS[r.type as keyof typeof ICONS] || Users;
            const util = Math.round((r.utilization || 0) * 100);
            return (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="surface-card surface-card-hover p-5"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-lg bg-secondary/15 text-secondary grid place-items-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-semibold">{r.name}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {r.building}
                      </div>
                    </div>
                  </div>
                  <Pill tone={r.type === "lab" ? "accent" : "muted"}>{r.type}</Pill>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-muted/50 px-3 py-2">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      Capacity
                    </div>
                    <div className="font-semibold">{r.capacity}</div>
                  </div>
                  <div className="rounded-lg bg-muted/50 px-3 py-2">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      Utilization
                    </div>
                    <div className="font-semibold">{util}%</div>
                  </div>
                </div>

                <div className="mt-3">
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${util}%` }}
                      transition={{ duration: 0.5 }}
                      className={cn(
                        "h-full rounded-full",
                        util > 80 ? "bg-accent" : "bg-primary"
                      )}
                    />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs">
                  <Pill tone={util > 75 ? "warning" : "success"}>
                    {util > 75 ? "High demand" : "Open slots"}
                  </Pill>
                  <button className="text-primary font-medium hover:underline">
                    View schedule →
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </AppLayout>
  );
}
