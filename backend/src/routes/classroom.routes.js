const express = require('express');
const router = express.Router();
const classroomController = require('../controllers/classroom.controller');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', classroomController.getAll.bind(classroomController));
router.get('/:id', classroomController.getById.bind(classroomController));

// Protected routes (Admin only)
router.post('/', authMiddleware(['Admin']), classroomController.create.bind(classroomController));

module.exports = router;
