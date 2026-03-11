const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const { createLesson, getLessons } = require('../controllers/lessonController');
const { getSessionsByLesson } = require('../controllers/sessionController');

router.post('/', authMiddleware, roleMiddleware('mentor'), createLesson);
router.get('/', authMiddleware, getLessons);
router.get('/:id/sessions', authMiddleware, getSessionsByLesson);

module.exports = router;