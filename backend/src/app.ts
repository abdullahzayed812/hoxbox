import express, { Express, Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import { config } from "./config/env";
import { logger } from "./infrastructure/logger";
import { errorHandler } from "./middleware/errorHandler";
import { notFoundHandler } from "./middleware/notFoundHandler";
import { requestId } from "./middleware/requestId";
import { securityMiddleware } from "./middleware/security";
import { globalRateLimiter } from "./middleware/rateLimiter";
import { 
  fraudDetectionMiddleware, 
  fraudStatusHandler
} from "./middleware/fraudMiddleware";
import { apiRouter } from "./modules/router";

export const app: Express = express();

// ─── Trust proxy ────────────────────────────────────────────────────────────
app.set("trust proxy", 1);

// ─── Security ───────────────────────────────────────────────────────────────
app.use(helmet({
  contentSecurityPolicy: config.nodeEnv === "production",
  crossOriginEmbedderPolicy: false,
}));
app.use(securityMiddleware);

// ─── CORS ───────────────────────────────────────────────────────────────────
app.use(cors({
  origin: config.cors.origins,
  credentials: config.cors.credentials,
  methods: ["GET","POST","PUT","PATCH","DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type","Authorization","X-Request-ID","X-API-Version","X-Device-ID","X-Session-ID"],
}));

// ─── Compression + Parsing ──────────────────────────────────────────────────
app.use(compression());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// ─── Request ID + Rate Limiter ──────────────────────────────────────────────
app.use(requestId);
app.use(globalRateLimiter);

// ─── Anti-Fraud System ─────────────────────────────────────────────────────
app.use(fraudDetectionMiddleware);

// ─── HTTP Logging ───────────────────────────────────────────────────────────
if (config.nodeEnv !== "test") {
  app.use(morgan("combined", {
    stream: { write: (msg) => logger.http(msg.trim()) },
    skip: (req) => req.url === "/api/health",
  }));
}

// ─── Healthcheck ─────────────────────────────────────────────────────────────
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", version: config.apiVersion, timestamp: new Date().toISOString() });
});

// ─── Fraud Status Endpoint ──────────────────────────────────────────────────
app.get("/api/fraud/status", fraudStatusHandler);

// ─── API Routes ──────────────────────────────────────────────────────────────
app.use("/api", apiRouter);

// ─── Error Handling ──────────────────────────────────────────────────────────
app.use(notFoundHandler);
app.use(errorHandler);
