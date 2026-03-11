const rateLimit = require('express-rate-limit');

const llmRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: 'Too many requests. Please try again after a minute.',
  },
});

module.exports = llmRateLimiter;
