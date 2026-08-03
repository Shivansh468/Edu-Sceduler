const prisma = require('../config/db');

class ClassroomService {
  async getAllClassrooms() {
    return prisma.classroom.findMany();
  }

  async getClassroomById(id) {
    return prisma.classroom.findUnique({ where: { id } });
  }

  async createClassroom(data) {
    return prisma.classroom.create({
      data: {
        name: data.name,
        capacity: data.capacity,
        type: data.type,
        building: data.building,
        utilization: data.utilization || 0.0,
      }
    });
  }
}

module.exports = new ClassroomService();
