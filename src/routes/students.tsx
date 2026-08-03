import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Plus, Users, GraduationCap } from "lucide-react";
import { AppLayout } from "@/layouts/AppLayout";
import { SectionHeader, Pill } from "@/components/ui-bits";
import { CLASS_GROUPS } from "@/lib/mock-data";

export const Route = createFileRoute("/students")({
  head: () => ({
    meta: [
      { title: "Student Groups — EduScheduler" },
      { name: "description", content: "Manage class sections, courses and batches." },
    ],
  }),
  component: StudentsPage,
});

function StudentsPage() {
  return (
    <AppLayout>
      <SectionHeader
        title="Class Groups"
        description="Sections, courses and student batches"
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            <Plus className="h-4 w-4" /> New group
          </button>
        }
      />

      <div className="surface-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="text-left px-5 py-3 font-medium">Group</th>
              <th className="text-left px-5 py-3 font-medium">Course</th>
              <th className="text-left px-5 py-3 font-medium">Semester</th>
              <th className="text-left px-5 py-3 font-medium">Students</th>
              <th className="text-left px-5 py-3 font-medium">Section</th>
              <th className="text-right px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {CLASS_GROUPS.map((c, i) => (
              <motion.tr
                key={c.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.04 }}
                className="border-t border-border hover:bg-muted/30 transition-colors"
              >
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-primary/15 text-primary grid place-items-center">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <div className="font-semibold">{c.name}</div>
                  </div>
                </td>
                <td className="px-5 py-3 text-muted-foreground">{c.course}</td>
                <td className="px-5 py-3">Sem {c.semester}</td>
                <td className="px-5 py-3">
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-muted-foreground" />
                    {c.students}
                  </span>
                </td>
                <td className="px-5 py-3">{c.section}</td>
                <td className="px-5 py-3 text-right">
                  <Pill tone="success">Active</Pill>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
