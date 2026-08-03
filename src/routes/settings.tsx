import { createFileRoute } from "@tanstack/react-router";
import { Sun, Moon, Calendar, Clock, Bell, Bookmark } from "lucide-react";
import { AppLayout } from "@/layouts/AppLayout";
import { SectionHeader } from "@/components/ui-bits";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — EduScheduler" },
      { name: "description", content: "Configure theme, academic calendar, time slots and notifications." },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const { theme, setTheme } = useTheme();
  return (
    <AppLayout>
      <SectionHeader title="Settings" description="Customize your workspace" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="surface-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Bookmark className="h-4 w-4 text-primary" />
            <h3 className="font-semibold">Appearance</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-4">Switch between calm light and dark themes.</p>
          <div className="grid grid-cols-2 gap-3">
            {(["light", "dark"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={cn(
                  "rounded-xl border-2 p-4 text-left transition-all",
                  theme === t ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                )}
              >
                <div className="flex items-center gap-2 font-medium capitalize">
                  {t === "light" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  {t}
                </div>
                <div className="mt-3 flex gap-1.5">
                  <div className={cn("h-6 w-6 rounded", t === "light" ? "bg-[#F9F9FB] border border-border" : "bg-[#1A1D21]")}></div>
                  <div className="h-6 w-6 rounded bg-primary"></div>
                  <div className="h-6 w-6 rounded bg-secondary"></div>
                  <div className="h-6 w-6 rounded bg-accent"></div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="h-4 w-4 text-secondary" />
            <h3 className="font-semibold">Academic calendar</h3>
          </div>
          <div className="space-y-3 text-sm">
            <Row label="Current session" value="Fall 2026" />
            <Row label="Working days" value="Mon — Sat" />
            <Row label="Semester ends" value="Dec 18, 2026" />
            <Row label="Holidays" value="12 scheduled" />
          </div>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="h-4 w-4 text-accent" />
            <h3 className="font-semibold">Time slot configuration</h3>
          </div>
          <div className="space-y-2">
            {["09:00 – 09:50", "09:55 – 10:45", "10:50 – 11:40", "12:00 – 12:50", "12:55 – 13:45", "14:30 – 15:20", "15:25 – 16:15"].map((s) => (
              <div key={s} className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm">
                <span>{s}</span>
                <span className="text-xs text-muted-foreground">50 min</span>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Bell className="h-4 w-4 text-primary" />
            <h3 className="font-semibold">Notifications</h3>
          </div>
          <div className="space-y-3">
            {[
              ["Schedule conflicts", true],
              ["Faculty changes", true],
              ["Attendance alerts", false],
              ["Weekly summary email", true],
            ].map(([label, on]) => (
              <label key={label as string} className="flex items-center justify-between cursor-pointer">
                <span className="text-sm">{label}</span>
                <span className={cn("relative inline-flex h-5 w-9 rounded-full transition-colors", on ? "bg-primary" : "bg-muted")}>
                  <span className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform", on ? "translate-x-4" : "translate-x-0.5")} />
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border pb-2 last:border-b-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
