const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const llmRateLimiter = require('../utils/rateLimiter');
const { summarize } = require('../controllers/llmController');

router.post('/summarize', llmRateLimiter, authMiddleware, summarize);

module.exports = router;
