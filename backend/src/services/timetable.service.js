const prisma = require('../config/db');

class TimetableService {
  async generateSchedule(requests) {
    // requests: Array of { subjectId, facultyId, classGroupId, classroomId, type: 'lecture' | 'lab', duration: number }
    // type: 'lab' requires duration 2 consecutive slots
    // For simplicity, we just accept a list of assignments and find slots for them
    
    // We assume fixed days and slots for the engine
    const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
    // Slots 1 to 7
    const SLOTS = ["s1", "s2", "s3", "s4", "s5", "s6", "s7"];

    // In-memory grid to track allocations and detect conflicts
    // classroomGrid[day][slot][classroomId] = assignment
    // facultyGrid[day][slot][facultyId] = assignment
    // groupGrid[day][slot][classGroupId] = assignment

    const classroomGrid = {};
    const facultyGrid = {};
    const groupGrid = {};

    for (const day of DAYS) {
      classroomGrid[day] = {};
      facultyGrid[day] = {};
      groupGrid[day] = {};
      for (const slot of SLOTS) {
        classroomGrid[day][slot] = {};
        facultyGrid[day][slot] = {};
        groupGrid[day][slot] = {};
      }
    }

    const schedule = [];
    const rejected = [];

    for (const req of requests) {
      const { subjectId, facultyId, classGroupId, classroomId, type, isDryRun } = req;
      const duration = type === 'lab' ? 2 : 1;

      let placed = false;

      // Simple greedy allocation: find first available contiguous block
      for (const day of DAYS) {
        if (placed) break;

        for (let i = 0; i <= SLOTS.length - duration; i++) {
          let canPlace = true;
          const targetSlots = SLOTS.slice(i, i + duration);

          // Check for conflicts
          for (const slot of targetSlots) {
            if (
              classroomGrid[day][slot][classroomId] ||
              facultyGrid[day][slot][facultyId] ||
              groupGrid[day][slot][classGroupId]
            ) {
              canPlace = false;
              break;
            }
          }

          if (canPlace) {
            // Allocate
            for (const slot of targetSlots) {
              const entry = { day, slotId: slot, subjectId, facultyId, classroomId, classGroupId };
              classroomGrid[day][slot][classroomId] = entry;
              facultyGrid[day][slot][facultyId] = entry;
              groupGrid[day][slot][classGroupId] = entry;
              schedule.push(entry);
            }
            placed = true;
            break;
          }
        }
      }

      if (!placed) {
        rejected.push(req);
      }
    }

    if (rejected.length > 0) {
      // For dry-run test, we might return rejected as well
      return { success: false, conflicts: rejected, schedule: [] };
    }

    // Persist to DB if not just a dry-run test, but here we just return the schedule plan
    // Real implementation would delete old schedule and insert new ones
    return { success: true, conflicts: [], schedule };
  }
}

module.exports = new TimetableService();
