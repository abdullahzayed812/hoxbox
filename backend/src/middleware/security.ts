import { Request, Response, NextFunction } from "express";

export function securityMiddleware(req: Request, res: Response, next: NextFunction): void {
  // Remove server identity headers
  res.removeHeader("X-Powered-By");

  // Security headers
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  next();
}
