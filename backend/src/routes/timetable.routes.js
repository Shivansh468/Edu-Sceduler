const express = require('express');
const router = express.Router();
const timetableController = require('../controllers/timetable.controller');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', timetableController.list.bind(timetableController));

// Protected routes (Admin only) for generating schedule
router.post('/generate', authMiddleware(['Admin']), timetableController.generate.bind(timetableController));
router.post('/:id/move', authMiddleware(['Admin']), timetableController.move.bind(timetableController));

module.exports = router;
