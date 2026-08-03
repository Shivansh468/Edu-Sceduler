const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const SUBJECTS = [
  { id: "sub1", code: "MTH201", name: "Linear Algebra", key: "math", weeklyHours: 4, department: "Mathematics" },
  { id: "sub2", code: "PHY210", name: "Quantum Physics", key: "science", weeklyHours: 3, department: "Sciences" },
  { id: "sub3", code: "ENG140", name: "Modern Literature", key: "english", weeklyHours: 3, department: "Humanities" },
  { id: "sub4", code: "HIS120", name: "World History", key: "history", weeklyHours: 2, department: "Humanities" },
  { id: "sub5", code: "ART150", name: "Visual Design", key: "art", weeklyHours: 2, department: "Arts" },
  { id: "sub6", code: "CSE220", name: "Data Structures", key: "cs", weeklyHours: 4, department: "Computer Science" },
  { id: "sub7", code: "PED100", name: "Physical Education", key: "pe", weeklyHours: 2, department: "Sports" },
  { id: "sub8", code: "CSE221", name: "Algorithms Lab", key: "lab", weeklyHours: 3, department: "Computer Science" },
];

const FACULTY = [
  { id: "f1", name: "Dr. Anika Rao", email: "anika.rao@school.edu", department: "Mathematics", subjects: ["sub1"], weeklyLoad: 14, maxLoad: 20, availability: 0.82, initials: "AR" },
  { id: "f2", name: "Prof. Marcus Lin", email: "marcus.lin@school.edu", department: "Sciences", subjects: ["sub2"], weeklyLoad: 12, maxLoad: 18, availability: 0.78, initials: "ML" },
  { id: "f3", name: "Ms. Elena Park", email: "elena.park@school.edu", department: "Humanities", subjects: ["sub3", "sub4"], weeklyLoad: 16, maxLoad: 18, availability: 0.6, initials: "EP" },
  { id: "f4", name: "Mr. Devon Wright", email: "devon.wright@school.edu", department: "Arts", subjects: ["sub5"], weeklyLoad: 8, maxLoad: 16, availability: 0.9, initials: "DW" },
  { id: "f5", name: "Dr. Priya Shah", email: "priya.shah@school.edu", department: "Computer Science", subjects: ["sub6", "sub8"], weeklyLoad: 18, maxLoad: 20, availability: 0.55, initials: "PS" },
  { id: "f6", name: "Coach Jordan Reyes", email: "jordan.reyes@school.edu", department: "Sports", subjects: ["sub7"], weeklyLoad: 10, maxLoad: 14, availability: 0.7, initials: "JR" },
];

const CLASSROOMS = [
  { id: "r1", name: "Room 201", capacity: 40, type: "lecture", building: "Hawking Hall", utilization: 0.72 },
  { id: "r2", name: "Room 305", capacity: 35, type: "lecture", building: "Hawking Hall", utilization: 0.58 },
  { id: "r3", name: "Lab A", capacity: 24, type: "lab", building: "Turing Wing", utilization: 0.81 },
  { id: "r4", name: "Lab B", capacity: 24, type: "lab", building: "Turing Wing", utilization: 0.45 },
  { id: "r5", name: "Seminar Hall", capacity: 80, type: "seminar", building: "Main Block", utilization: 0.35 },
  { id: "r6", name: "Room 110", capacity: 30, type: "lecture", building: "Main Block", utilization: 0.63 },
];

async function main() {
  for (const s of SUBJECTS) {
    await prisma.subject.upsert({
      where: { code: s.code },
      update: { name: s.name, key: s.key, weeklyHours: s.weeklyHours, department: s.department },
      create: s,
    });
  }

  // We assume the user for these faculties might not exist, or they do.
  // Actually we need to make sure we don't duplicate faculties.
  for (const f of FACULTY) {
    // Check if user exists
    let user = await prisma.user.findUnique({ where: { email: f.email } });
    if (!user) {
      user = await prisma.user.create({
        data: {
          name: f.name,
          email: f.email,
          password: 'mock',
          role: 'Faculty',
          initials: f.initials,
          organization: 'Greenwood College'
        }
      });
    }

    const facultyRecord = await prisma.faculty.upsert({
      where: { email: f.email },
      update: {
        name: f.name,
        department: f.department,
        weeklyLoad: f.weeklyLoad,
        maxLoad: f.maxLoad,
        availability: f.availability,
        initials: f.initials,
        subjects: {
          connect: f.subjects.map(id => ({ id }))
        }
      },
      create: {
        id: f.id,
        userId: user.id,
        name: f.name,
        email: f.email,
        department: f.department,
        weeklyLoad: f.weeklyLoad,
        maxLoad: f.maxLoad,
        availability: f.availability,
        initials: f.initials,
        subjects: {
          connect: f.subjects.map(id => ({ id }))
        }
      }
    });
  }

  for (const r of CLASSROOMS) {
    await prisma.classroom.upsert({
      where: { id: r.id },
      update: { name: r.name, capacity: r.capacity, type: r.type, building: r.building, utilization: r.utilization },
      create: r,
    });
  }

  console.log('Classrooms, Subjects, and Faculty seeded successfully.');
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());