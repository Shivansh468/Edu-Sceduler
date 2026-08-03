export interface ScheduleEntry {
  id: string;
  day: string;
  slotId: string;
  subjectId: string;
  facultyId: string;
  classroomId: string;
  classGroupId: string;
}

export const timetableService = {
  list: async (classGroupId?: string): Promise<ScheduleEntry[]> => {
    const res = await fetch(`http://localhost:5001/api/timetable${classGroupId ? `?group=${classGroupId}` : ""}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("edusched.token") || ""}`,
      },
    });
    if (!res.ok) throw new Error("Failed to fetch timetable");
    return res.json();
  },
  generate: async (classGroupId: string): Promise<{ jobId: string; status: "queued" }> => {
    const res = await fetch("http://localhost:5001/api/timetable/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("edusched.token") || ""}`,
      },
      body: JSON.stringify({ classGroupId }),
    });
    if (!res.ok) throw new Error("Failed to generate timetable");
    return res.json();
  },
  move: async (entryId: string, day: string, slotId: string): Promise<{ ok: true; entryId: string; day: string; slotId: string }> => {
    const res = await fetch(`http://localhost:5001/api/timetable/${entryId}/move`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("edusched.token") || ""}`,
      },
      body: JSON.stringify({ day, slotId }),
    });
    if (!res.ok) throw new Error("Failed to move timetable entry");
    return res.json();
  },
};
