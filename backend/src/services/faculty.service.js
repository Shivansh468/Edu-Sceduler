const prisma = require('../config/db');
const bcrypt = require('bcrypt');

class FacultyService {
  async getAllFaculty() {
    const faculties = await prisma.faculty.findMany({
      include: {
        subjects: true,
      },
    });
    return faculties.map(f => ({
      ...f,
      subjects: f.subjects.map(s => s.id)
    }));
  }

  async getFacultyById(id) {
    const f = await prisma.faculty.findUnique({
      where: { id },
      include: { subjects: true },
    });
    if (!f) return null;
    return {
      ...f,
      subjects: f.subjects.map(s => s.id)
    };
  }

  async createFaculty(data) {
    const hashedPassword = await bcrypt.hash('defaultpassword', 10); // Default password for new faculty
    
    return prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          name: data.name,
          email: data.email,
          password: hashedPassword,
          role: 'Faculty',
          initials: data.initials,
          organization: 'Greenwood College'
        }
      });

      const faculty = await tx.faculty.create({
        data: {
          userId: user.id,
          name: data.name,
          email: data.email,
          department: data.department,
          maxLoad: data.maxLoad,
          weeklyLoad: data.weeklyLoad || 0,
          availability: data.availability ?? 1.0,
          initials: data.initials,
        }
      });

      return { ...faculty, subjects: [] };
    });
  }
}

module.exports = new FacultyService();
