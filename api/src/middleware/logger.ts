import { Request, Response, NextFunction } from "express";
import { logger } from "../infrastructure/logger";

export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const start = Date.now();
  res.on("finish", () => {
    const ms = Date.now() - start;
    logger.http(`${req.method} ${req.path} ${res.statusCode} ${ms}ms`);
  });
  next();
}
