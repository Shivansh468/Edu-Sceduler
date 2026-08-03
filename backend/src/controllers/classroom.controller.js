const classroomService = require('../services/classroom.service');

class ClassroomController {
  async getAll(req, res) {
    try {
      const classrooms = await classroomService.getAllClassrooms();
      res.json(classrooms);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async getById(req, res) {
    try {
      const classroom = await classroomService.getClassroomById(req.params.id);
      if (!classroom) return res.status(404).json({ message: 'Classroom not found' });
      res.json(classroom);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async create(req, res) {
    try {
      const classroom = await classroomService.createClassroom(req.body);
      res.status(201).json(classroom);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
}

module.exports = new ClassroomController();
