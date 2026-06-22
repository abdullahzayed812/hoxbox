import { z } from "zod";

const envSchema = z.object({
  NODE_ENV:              z.enum(["development","production","test"]).default("development"),
  PORT:                  z.coerce.number().default(5000),
  API_VERSION:           z.string().default("v1"),
  DATABASE_URL:          z.string().url(),
  REDIS_URL:             z.string().default("redis://localhost:6379"),
  JWT_SECRET:            z.string().min(32),
  JWT_EXPIRES_IN:        z.string().default("7d"),
  JWT_REFRESH_SECRET:    z.string().min(32),
  JWT_REFRESH_EXPIRES_IN:z.string().default("30d"),
  BCRYPT_ROUNDS:         z.coerce.number().default(12),
  CORS_ORIGINS:          z.string().default("http://localhost:3000"),
  CORS_CREDENTIALS:      z.string().default("true"),
  RATE_LIMIT_WINDOW_MS:  z.coerce.number().default(900000),
  RATE_LIMIT_MAX:        z.coerce.number().default(100),
  AUTH_RATE_LIMIT_MAX:   z.coerce.number().default(10),
  METRICS_ENABLED:       z.string().default("false"),
  METRICS_PORT:          z.coerce.number().default(9090),
  LOG_LEVEL:             z.enum(["error","warn","info","http","debug"]).default("info"),
});

function validateEnv() {
  const result = envSchema.safeParse(process.env);
  if (!result.success) {
    console.error("❌ Invalid environment variables:", result.error.flatten().fieldErrors);
    process.exit(1);
  }
  return result.data;
}

const env = validateEnv();

export const config = {
  nodeEnv:    env.NODE_ENV,
  port:       env.PORT,
  apiVersion: env.API_VERSION,
  database: {
    url: env.DATABASE_URL,
  },
  redis: {
    url: env.REDIS_URL,
  },
  jwt: {
    secret:            env.JWT_SECRET,
    expiresIn:         env.JWT_EXPIRES_IN,
    refreshSecret:     env.JWT_REFRESH_SECRET,
    refreshExpiresIn:  env.JWT_REFRESH_EXPIRES_IN,
  },
  bcrypt: {
    rounds: env.BCRYPT_ROUNDS,
  },
  cors: {
    origins:     env.CORS_ORIGINS.split(",").map(s => s.trim()),
    credentials: env.CORS_CREDENTIALS === "true",
  },
  rateLimit: {
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    max:      env.RATE_LIMIT_MAX,
    authMax:  env.AUTH_RATE_LIMIT_MAX,
  },
  metrics: {
    enabled: env.METRICS_ENABLED === "true",
    port:    env.METRICS_PORT,
  },
  log: {
    level: env.LOG_LEVEL,
  },
} as const;
