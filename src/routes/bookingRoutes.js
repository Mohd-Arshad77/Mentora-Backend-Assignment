const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const { createBooking } = require('../controllers/bookingController');

router.post('/', authMiddleware, roleMiddleware('parent'), createBooking);

module.exports = router;
