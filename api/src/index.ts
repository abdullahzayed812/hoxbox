import express from "express";
import cors from "cors";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";
import path from "path";
import { createProxyMiddleware } from "http-proxy-middleware";
import { globalRateLimiter, authRateLimiter } from "./middleware/rateLimiter";
import { requestLogger } from "./middleware/logger";
import { requestIdMiddleware } from "./middleware/requestId";
import { versionMiddleware } from "./middleware/versioning";
import { errorHandler } from "./middleware/errorHandler";
import { notFound } from "./middleware/notFound";
import { logger } from "./infrastructure/logger";

const PORT = parseInt(process.env["PORT"] ?? "4000");
const BACKEND = process.env["BACKEND_URL"] ?? "http://localhost:5000";
const ORIGINS = (process.env["CORS_ORIGINS"] ?? "").split(",").map((s) => s.trim());

const app = express();

// Security
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: ORIGINS, credentials: true }));

// Request tracking
app.use(requestIdMiddleware);
app.use(versionMiddleware);
app.use(requestLogger);

// Rate limiting
app.use("/v1/auth", authRateLimiter);
app.use(globalRateLimiter);

// Health
app.get("/health", (_req, res) => res.json({ status: "ok", version: "v1", gateway: true }));
app.get("/", (_req, res) => res.json({ service: "HOXBOX API Gateway", version: "v1", docs: "/docs" }));

// API Docs
const spec = YAML.load(path.join(__dirname, "../openapi.yaml"));
app.use(
  "/docs",
  swaggerUi.serve,
  swaggerUi.setup(spec, {
    customSiteTitle: "HOXBOX API Docs",
    customCss: ".swagger-ui .topbar { background: #E50914 }",
  }),
);

// Proxy all /v1 requests to backend
app.use(
  "/v1",
  createProxyMiddleware({
    target: BACKEND,
    changeOrigin: true,
    pathRewrite: { "^/": "/api/v1/" },
    on: {
      error: (err, _req, res: any) => {
        logger.error("Proxy error", err);
        res.status(502).json({ success: false, error: { code: "GATEWAY_ERROR", message: "Backend unavailable" } });
      },
    },
  }),
);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  logger.info(`🌐 HOXBOX API Gateway on :${PORT} → backend: ${BACKEND}`);
  logger.info(`📖 API Docs: http://localhost:${PORT}/docs`);
});
