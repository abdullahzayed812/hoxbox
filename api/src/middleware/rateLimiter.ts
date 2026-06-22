import rateLimit from "express-rate-limit";

const handler = (_req: any, res: any) =>
  res.status(429).json({ success: false, error: { code: "RATE_LIMIT_EXCEEDED", message: "Too many requests" } });

export const globalRateLimiter = rateLimit({
  windowMs: parseInt(process.env["RATE_LIMIT_WINDOW_MS"] ?? "900000"),
  max:      parseInt(process.env["RATE_LIMIT_MAX"] ?? "200"),
  standardHeaders: true, legacyHeaders: false,
  handler, skip: (req) => req.url === "/health",
});

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: 10,
  standardHeaders: true, legacyHeaders: false,
  handler,
});
