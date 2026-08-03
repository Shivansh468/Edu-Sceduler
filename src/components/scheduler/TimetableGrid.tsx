import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import {
  DAYS,
  TIME_SLOTS,
  SCHEDULE,
  SUBJECT_TOKEN,
  getFaculty,
  getRoom,
  getSubject,
  type Day,
  type ScheduleEntry,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const today: Day = (["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as Day[])[
  Math.min(5, Math.max(0, new Date().getDay() - 1))
] as Day;

function findEntry(day: Day, slotId: string): ScheduleEntry | undefined {
  return SCHEDULE.find((e) => e.day === day && e.slotId === slotId);
}

export function TimetableGrid({
  filter,
  highlightConflicts = true,
}: {
  filter?: { facultyId?: string; classroomId?: string };
  highlightConflicts?: boolean;
}) {
  // detect simple conflicts: same faculty or room across different class groups in same slot/day
  const conflictKeys = new Set<string>();
  if (highlightConflicts) {
    const seen: Record<string, string> = {};
    SCHEDULE.forEach((e) => {
      const fk = `f-${e.day}-${e.slotId}-${e.facultyId}`;
      const rk = `r-${e.day}-${e.slotId}-${e.classroomId}`;
      if (seen[fk] && seen[fk] !== e.classGroupId) conflictKeys.add(e.id);
      if (seen[rk] && seen[rk] !== e.classGroupId) conflictKeys.add(e.id);
      seen[fk] = e.classGroupId;
      seen[rk] = e.classGroupId;
    });
  }

  return (
    <div className="surface-card overflow-hidden">
      <div className="overflow-x-auto">
        <div className="min-w-[900px]">
          <div
            className="grid border-b border-border bg-muted/40 text-xs font-medium text-muted-foreground"
            style={{ gridTemplateColumns: `120px repeat(${DAYS.length}, minmax(0,1fr))` }}
          >
            <div className="px-4 py-3">Time</div>
            {DAYS.map((d) => (
              <div
                key={d}
                className={cn(
                  "px-4 py-3 text-center",
                  d === today && "text-primary"
                )}
              >
                <div className="text-[10px] uppercase tracking-wider">{d}</div>
                {d === today && (
                  <div className="mx-auto mt-1 h-1 w-6 rounded-full bg-primary/60" />
                )}
              </div>
            ))}
          </div>

          {TIME_SLOTS.map((slot) => (
            <div
              key={slot.id}
              className="grid border-b border-border last:border-b-0"
              style={{ gridTemplateColumns: `120px repeat(${DAYS.length}, minmax(0,1fr))` }}
            >
              <div className="px-4 py-3 text-xs text-muted-foreground border-r border-border bg-muted/20">
                <div className="font-medium text-foreground">{slot.start}</div>
                <div>{slot.end}</div>
              </div>

              {DAYS.map((day) => {
                if (slot.isBreak) {
                  return (
                    <div
                      key={day + slot.id}
                      className="px-3 py-3 text-[11px] text-muted-foreground italic bg-muted/10 border-r border-border last:border-r-0 text-center"
                    >
                      Break
                    </div>
                  );
                }
                const entry = findEntry(day, slot.id);
                const matchesFilter =
                  !entry ||
                  (!filter?.facultyId || entry.facultyId === filter.facultyId) &&
                    (!filter?.classroomId || entry.classroomId === filter.classroomId);

                if (!entry || !matchesFilter) {
                  return (
                    <div
                      key={day + slot.id}
                      className="border-r border-border last:border-r-0 p-2 group"
                    >
                      <div className="h-full min-h-[68px] rounded-md border border-dashed border-border/70 text-[11px] text-muted-foreground/70 grid place-items-center group-hover:border-primary/40 group-hover:text-primary transition-colors">
                        + Empty
                      </div>
                    </div>
                  );
                }
                const subject = getSubject(entry.subjectId);
                const faculty = getFaculty(entry.facultyId);
                const room = getRoom(entry.classroomId);
                const conflict = conflictKeys.has(entry.id);
                return (
                  <div
                    key={day + slot.id}
                    className="border-r border-border last:border-r-0 p-1.5"
                  >
                    <motion.div
                      whileHover={{ y: -2 }}
                      className={cn(
                        "group relative h-full min-h-[68px] rounded-md p-2.5 cursor-grab",
                        SUBJECT_TOKEN[subject.key],
                        conflict && "ring-2 ring-destructive/60"
                      )}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <div className="text-[11px] font-semibold tracking-wide text-foreground/80">
                          {subject.code}
                        </div>
                        {conflict && (
                          <AlertTriangle className="h-3 w-3 text-destructive" />
                        )}
                      </div>
                      <div className="mt-0.5 text-[13px] font-medium leading-tight text-foreground line-clamp-1">
                        {subject.name}
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[10px] text-foreground/70">
                        <span className="truncate">{faculty.name.split(" ").slice(-1)}</span>
                        <span className="rounded bg-background/60 px-1.5 py-0.5">{room.name}</span>
                      </div>

                      <div className="pointer-events-none absolute z-10 left-1/2 -translate-x-1/2 -top-1 -translate-y-full w-56 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="surface-card p-3 text-xs shadow-lg">
                          <div className="font-semibold">{subject.name}</div>
                          <div className="text-muted-foreground">{subject.code}</div>
                          <div className="mt-2 grid grid-cols-2 gap-1">
                            <span className="text-muted-foreground">Faculty</span>
                            <span>{faculty.name}</span>
                            <span className="text-muted-foreground">Room</span>
                            <span>{room.name}</span>
                            <span className="text-muted-foreground">Duration</span>
                            <span>{slot.start} – {slot.end}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
