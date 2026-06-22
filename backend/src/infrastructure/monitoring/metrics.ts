import http from "http";
import client from "prom-client";
import { config } from "../../config/env";
import { logger } from "../logger";

const register = new client.Registry();

// Default metrics (CPU, memory, event loop)
client.collectDefaultMetrics({ register, prefix: "hoxbox_" });

// Custom metrics
export const httpRequestDuration = new client.Histogram({
  name:    "hoxbox_http_request_duration_seconds",
  help:    "HTTP request duration",
  labelNames: ["method", "route", "status_code"],
  buckets: [0.01, 0.05, 0.1, 0.5, 1, 5],
  registers: [register],
});

export const activeConnections = new client.Gauge({
  name:    "hoxbox_active_connections",
  help:    "Active WebSocket/HTTP connections",
  registers: [register],
});

export const coinsDistributed = new client.Counter({
  name:    "hoxbox_coins_distributed_total",
  help:    "Total coins distributed to users",
  registers: [register],
});

export function setupMetrics(): void {
  const metricsServer = http.createServer(async (_req, res) => {
    res.setHeader("Content-Type", register.contentType);
    res.end(await register.metrics());
  });
  metricsServer.listen(config.metrics.port, () => {
    logger.info(`Metrics on :${config.metrics.port}/metrics`);
  });
}

export { register };
