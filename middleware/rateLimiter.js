import rateLimit from 'express-rate-limit';

// Rate limiter for import endpoint
// Max 10 requests per 1 minute per IP
export const importRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: {
    success: false,
    error: 'Too many requests. Please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
