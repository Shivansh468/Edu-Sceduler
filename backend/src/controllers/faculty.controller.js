const facultyService = require('../services/faculty.service');

class FacultyController {
  async getAll(req, res) {
    try {
      const faculty = await facultyService.getAllFaculty();
      res.json(faculty);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async getById(req, res) {
    try {
      const faculty = await facultyService.getFacultyById(req.params.id);
      if (!faculty) return res.status(404).json({ message: 'Faculty not found' });
      res.json(faculty);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async create(req, res) {
    try {
      const faculty = await facultyService.createFaculty(req.body);
      res.status(201).json(faculty);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
}

module.exports = new FacultyController();
