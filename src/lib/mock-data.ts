// Mock dataset that simulates API responses for EduScheduler.
// Structured to make REST integration drop-in later.

export type SubjectKey =
  | "math"
  | "science"
  | "english"
  | "history"
  | "art"
  | "cs"
  | "pe"
  | "lab";

export interface Subject {
  id: string;
  code: string;
  name: string;
  key: SubjectKey;
  weeklyHours: number;
  department: string;
}

export interface Faculty {
  id: string;
  name: string;
  email: string;
  department: string;
  subjects: string[]; // subject ids
  weeklyLoad: number; // hours assigned
  maxLoad: number;
  availability: number; // 0..1
  initials: string;
}

export interface Classroom {
  id: string;
  name: string;
  capacity: number;
  type: "lecture" | "lab" | "seminar";
  building: string;
  utilization: number; // 0..1
}

export interface ClassGroup {
  id: string;
  name: string;
  course: string;
  semester: number;
  students: number;
  section: string;
}

export interface TimeSlot {
  id: string;
  start: string; // "09:00"
  end: string;
  isBreak?: boolean;
}

export type Day = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat";

export interface ScheduleEntry {
  id: string;
  day: Day;
  slotId: string;
  subjectId: string;
  facultyId: string;
  classroomId: string;
  classGroupId: string;
}

export const DAYS: Day[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const TIME_SLOTS: TimeSlot[] = [
  { id: "s1", start: "09:00", end: "09:50" },
  { id: "s2", start: "09:55", end: "10:45" },
  { id: "s3", start: "10:50", end: "11:40" },
  { id: "b1", start: "11:40", end: "12:00", isBreak: true },
  { id: "s4", start: "12:00", end: "12:50" },
  { id: "s5", start: "12:55", end: "13:45" },
  { id: "b2", start: "13:45", end: "14:30", isBreak: true },
  { id: "s6", start: "14:30", end: "15:20" },
  { id: "s7", start: "15:25", end: "16:15" },
];

export const SUBJECTS: Subject[] = [
  { id: "sub1", code: "MTH201", name: "Linear Algebra", key: "math", weeklyHours: 4, department: "Mathematics" },
  { id: "sub2", code: "PHY210", name: "Quantum Physics", key: "science", weeklyHours: 3, department: "Sciences" },
  { id: "sub3", code: "ENG140", name: "Modern Literature", key: "english", weeklyHours: 3, department: "Humanities" },
  { id: "sub4", code: "HIS120", name: "World History", key: "history", weeklyHours: 2, department: "Humanities" },
  { id: "sub5", code: "ART150", name: "Visual Design", key: "art", weeklyHours: 2, department: "Arts" },
  { id: "sub6", code: "CSE220", name: "Data Structures", key: "cs", weeklyHours: 4, department: "Computer Science" },
  { id: "sub7", code: "PED100", name: "Physical Education", key: "pe", weeklyHours: 2, department: "Sports" },
  { id: "sub8", code: "CSE221", name: "Algorithms Lab", key: "lab", weeklyHours: 3, department: "Computer Science" },
];

export const FACULTY: Faculty[] = [
  { id: "f1", name: "Dr. Anika Rao", email: "anika.rao@school.edu", department: "Mathematics", subjects: ["sub1"], weeklyLoad: 14, maxLoad: 20, availability: 0.82, initials: "AR" },
  { id: "f2", name: "Prof. Marcus Lin", email: "marcus.lin@school.edu", department: "Sciences", subjects: ["sub2"], weeklyLoad: 12, maxLoad: 18, availability: 0.78, initials: "ML" },
  { id: "f3", name: "Ms. Elena Park", email: "elena.park@school.edu", department: "Humanities", subjects: ["sub3", "sub4"], weeklyLoad: 16, maxLoad: 18, availability: 0.6, initials: "EP" },
  { id: "f4", name: "Mr. Devon Wright", email: "devon.wright@school.edu", department: "Arts", subjects: ["sub5"], weeklyLoad: 8, maxLoad: 16, availability: 0.9, initials: "DW" },
  { id: "f5", name: "Dr. Priya Shah", email: "priya.shah@school.edu", department: "Computer Science", subjects: ["sub6", "sub8"], weeklyLoad: 18, maxLoad: 20, availability: 0.55, initials: "PS" },
  { id: "f6", name: "Coach Jordan Reyes", email: "jordan.reyes@school.edu", department: "Sports", subjects: ["sub7"], weeklyLoad: 10, maxLoad: 14, availability: 0.7, initials: "JR" },
];

export const CLASSROOMS: Classroom[] = [
  { id: "r1", name: "Room 201", capacity: 40, type: "lecture", building: "Hawking Hall", utilization: 0.72 },
  { id: "r2", name: "Room 305", capacity: 35, type: "lecture", building: "Hawking Hall", utilization: 0.58 },
  { id: "r3", name: "Lab A", capacity: 24, type: "lab", building: "Turing Wing", utilization: 0.81 },
  { id: "r4", name: "Lab B", capacity: 24, type: "lab", building: "Turing Wing", utilization: 0.45 },
  { id: "r5", name: "Seminar Hall", capacity: 80, type: "seminar", building: "Main Block", utilization: 0.35 },
  { id: "r6", name: "Room 110", capacity: 30, type: "lecture", building: "Main Block", utilization: 0.63 },
];

export const CLASS_GROUPS: ClassGroup[] = [
  { id: "c1", name: "CSE-A", course: "B.Tech Computer Science", semester: 3, students: 38, section: "A" },
  { id: "c2", name: "CSE-B", course: "B.Tech Computer Science", semester: 3, students: 36, section: "B" },
  { id: "c3", name: "ME-A", course: "B.Tech Mechanical", semester: 5, students: 32, section: "A" },
  { id: "c4", name: "BA-Lit", course: "BA Literature", semester: 1, students: 28, section: "A" },
];

function seedSchedule(): ScheduleEntry[] {
  const entries: ScheduleEntry[] = [];
  const pairs: Array<[string, string, string]> = [
    ["sub1", "f1", "r1"],
    ["sub6", "f5", "r2"],
    ["sub3", "f3", "r6"],
    ["sub2", "f2", "r1"],
    ["sub8", "f5", "r3"],
    ["sub5", "f4", "r5"],
    ["sub4", "f3", "r6"],
    ["sub7", "f6", "r5"],
  ];
  const slotIds = TIME_SLOTS.filter((s) => !s.isBreak).map((s) => s.id);
  let i = 0;
  DAYS.forEach((day) => {
    slotIds.forEach((slotId, idx) => {
      if ((idx + DAYS.indexOf(day)) % 3 === 0) return; // sparse
      const [subjectId, facultyId, classroomId] = pairs[i % pairs.length];
      entries.push({
        id: `e-${day}-${slotId}`,
        day,
        slotId,
        subjectId,
        facultyId,
        classroomId,
        classGroupId: "c1",
      });
      i++;
    });
  });
  return entries;
}

export const SCHEDULE: ScheduleEntry[] = seedSchedule();

export const SUBJECT_TOKEN: Record<SubjectKey, string> = {
  math: "bg-[var(--color-subj-math)]",
  science: "bg-[var(--color-subj-science)]",
  english: "bg-[var(--color-subj-english)]",
  history: "bg-[var(--color-subj-history)]",
  art: "bg-[var(--color-subj-art)]",
  cs: "bg-[var(--color-subj-cs)]",
  pe: "bg-[var(--color-subj-pe)]",
  lab: "bg-[var(--color-subj-lab)]",
};

export function getSubject(id: string) {
  return SUBJECTS.find((s) => s.id === id)!;
}
export function getFaculty(id: string) {
  return FACULTY.find((f) => f.id === id)!;
}
export function getRoom(id: string) {
  return CLASSROOMS.find((r) => r.id === id)!;
}
