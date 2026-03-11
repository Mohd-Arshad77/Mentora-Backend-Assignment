const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const { createStudent, getStudents } = require('../controllers/studentController');

router.post('/', authMiddleware, roleMiddleware('parent'), createStudent);
router.get('/', authMiddleware, roleMiddleware('parent'), getStudents);

module.exports = router;
