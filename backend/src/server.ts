import http from "http";
import { app } from "./app";
import { logger } from "./infrastructure/logger";
import { connectDatabase } from "./infrastructure/database/connection";
import { connectRedis } from "./infrastructure/cache/redis";
import { setupMetrics } from "./infrastructure/monitoring/metrics";
import { config } from "./config/env";

async function bootstrap(): Promise<void> {
  try {
    // Connect to database
    await connectDatabase();
    logger.info("✅ Database connected");

    // Connect to Redis
    await connectRedis();
    logger.info("✅ Redis connected");

    // Setup metrics server
    if (config.metrics.enabled) {
      setupMetrics();
      logger.info(`✅ Metrics server on :${config.metrics.port}`);
    }

    // Start HTTP server
    const server = http.createServer(app);
    server.listen(config.port, () => {
      logger.info(`🚀 HOXBOX Backend running on port ${config.port} [${config.nodeEnv}]`);
    });

    // Graceful shutdown
    const shutdown = async (signal: string) => {
      logger.info(`${signal} received — shutting down gracefully`);
      server.close(async () => {
        logger.info("HTTP server closed");
        process.exit(0);
      });
      setTimeout(() => process.exit(1), 30_000);
    };

    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGINT",  () => shutdown("SIGINT"));

  } catch (err) {
    logger.error("Fatal startup error", err);
    process.exit(1);
  }
}

bootstrap();
