import Redis from "ioredis";
import { config } from "../../config/env";
import { logger } from "../logger";

let redis: Redis;

export async function connectRedis(): Promise<Redis> {
  redis = new Redis(config.redis.url, {
    enableReadyCheck: true,
    maxRetriesPerRequest: 3,
    lazyConnect: true,
    retryStrategy: (times) => Math.min(times * 100, 3000),
  });

  redis.on("error", (err) => logger.error("Redis error", err));
  redis.on("ready", () => logger.info("Redis ready"));

  await redis.connect();
  return redis;
}

export function getRedis(): Redis {
  if (!redis) throw new Error("Redis not initialized");
  return redis;
}

export const cache = {
  async get<T>(key: string): Promise<T | null> {
    const val = await redis.get(key);
    return val ? JSON.parse(val) as T : null;
  },
  async set(key: string, value: unknown, ttlSeconds = 3600): Promise<void> {
    await redis.setex(key, ttlSeconds, JSON.stringify(value));
  },
  async del(key: string): Promise<void> {
    await redis.del(key);
  },
  async delPattern(pattern: string): Promise<void> {
    const keys = await redis.keys(pattern);
    if (keys.length) await redis.del(...keys);
  },
};
