import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";
import { AppLayout } from "@/layouts/AppLayout";
import { SectionHeader, StatCard } from "@/components/ui-bits";
import { CLASSROOMS, FACULTY } from "@/lib/mock-data";
import { TrendingUp, Gauge, Activity, Users } from "lucide-react";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics — EduScheduler" },
      { name: "description", content: "Timetable efficiency, faculty workload and attendance trends." },
    ],
  }),
  component: AnalyticsPage,
});

const ATT_TREND = [
  { day: "Mon", pct: 92 },
  { day: "Tue", pct: 89 },
  { day: "Wed", pct: 94 },
  { day: "Thu", pct: 88 },
  { day: "Fri", pct: 91 },
  { day: "Sat", pct: 85 },
];

function AnalyticsPage() {
  const workload = FACULTY.map((f) => ({ name: f.initials, hrs: f.weeklyLoad }));
  const usage = CLASSROOMS.map((r) => ({ name: r.name.replace("Room ", "R"), util: Math.round(r.utilization * 100) }));

  return (
    <AppLayout>
      <SectionHeader
        title="Analytics"
        description="Operational health of your timetable and campus"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Schedule efficiency" value="93%" hint="Filled slots / available" icon={<Gauge className="h-5 w-5" />} tone="primary" />
        <StatCard label="Avg faculty load" value="13h" hint="Weekly average" icon={<Users className="h-5 w-5" />} tone="secondary" />
        <StatCard label="Room usage" value="59%" hint="This week" icon={<Activity className="h-5 w-5" />} tone="accent" />
        <StatCard label="Attendance" value="90%" hint="+2.4% vs last week" icon={<TrendingUp className="h-5 w-5" />} tone="muted" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="surface-card p-5">
          <SectionHeader title="Faculty workload" description="Hours per week" />
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={workload}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="hrs" fill="var(--primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="surface-card p-5">
          <SectionHeader title="Room utilization" description="Across the week" />
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={usage}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="util" fill="var(--secondary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="surface-card p-5 xl:col-span-2">
          <SectionHeader title="Attendance trend" description="This week" />
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={ATT_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} domain={[70, 100]} />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="pct"
                  stroke="var(--accent)"
                  strokeWidth={2.5}
                  dot={{ fill: "var(--accent)", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
