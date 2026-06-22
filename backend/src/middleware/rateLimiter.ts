import rateLimit from "express-rate-limit";
import { config } from "../config/env";
import { Request, Response } from "express";

const rateLimitHandler = (_req: Request, res: Response) => {
  res.status(429).json({
    success: false,
    error: { code: "RATE_LIMIT_EXCEEDED", message: "Too many requests. Please try again later." },
  });
};

export const globalRateLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max:      config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders:   false,
  handler:         rateLimitHandler,
  skip: (req) => req.url === "/api/health",
});

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max:      config.rateLimit.authMax,
  standardHeaders: true,
  legacyHeaders:   false,
  handler:         rateLimitHandler,
});

export const uploadRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max:      20,
  handler:  rateLimitHandler,
});
