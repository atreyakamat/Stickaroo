import { RateLimiterMemory } from 'rate-limiter-flexible';
import type { RequestHandler } from 'express';
import { env } from '../config/env.js';

const limiter = new RateLimiterMemory({
  points: env.rateLimitMax,
  duration: env.rateLimitWindowMs / 1000
});

export const rateLimiter: RequestHandler = async (req, res, next) => {
  try {
    await limiter.consume(req.ip ?? 'anonymous');
    next();
  } catch {
    res.status(429).json({ success: false, message: 'Too many requests' });
  }
};
