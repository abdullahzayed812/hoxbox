import { Request, Response, NextFunction } from "express";
import { logger } from "../infrastructure/logger";

export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction): void {
  logger.error("Gateway error", { message: err.message, url: req.url });
  res.status(500).json({ success: false, error: { code: "GATEWAY_ERROR", message: err.message } });
}
