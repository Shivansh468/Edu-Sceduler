const express = require('express');
const router = express.Router();
const facultyController = require('../controllers/faculty.controller');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', facultyController.getAll.bind(facultyController));
router.get('/:id', facultyController.getById.bind(facultyController));

// Protected routes (Admin only)
router.post('/', authMiddleware(['Admin']), facultyController.create.bind(facultyController));

module.exports = router;
