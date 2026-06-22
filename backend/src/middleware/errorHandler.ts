import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { logger } from "../infrastructure/logger";
import { config } from "../config/env";

export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly code?: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "AppError";
  }
}

export class NotFoundError extends AppError {
  constructor(resource = "Resource") {
    super(404, `${resource} not found`, "NOT_FOUND");
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized") {
    super(401, message, "UNAUTHORIZED");
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "Forbidden") {
    super(403, message, "FORBIDDEN");
  }
}

export class ValidationError extends AppError {
  constructor(details: unknown) {
    super(422, "Validation failed", "VALIDATION_ERROR", details);
  }
}

export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction): void {
  const requestId = req.headers["x-request-id"] as string;

  if (err instanceof ZodError) {
    res.status(422).json({
      success: false,
      error: { code: "VALIDATION_ERROR", message: "Validation failed", details: err.flatten() },
      requestId,
    });
    return;
  }

  if (err instanceof AppError) {
    if (err.statusCode >= 500) {
      logger.error("Application error", { err, url: req.url, method: req.method, requestId });
    }
    res.status(err.statusCode).json({
      success: false,
      error: { code: err.code, message: err.message, ...(err.details ? { details: err.details } : {}) },
      requestId,
    });
    return;
  }

  logger.error("Unhandled error", { err, url: req.url, method: req.method, requestId });
  res.status(500).json({
    success: false,
    error: {
      code: "INTERNAL_ERROR",
      message: config.nodeEnv === "production" ? "Internal server error" : err.message,
    },
    requestId,
  });
}
