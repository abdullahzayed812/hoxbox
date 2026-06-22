import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { config } from "../../config/env";
import { logger } from "../logger";
import * as schema from "./schema";

let pool: Pool;
let db: ReturnType<typeof drizzle>;

export async function connectDatabase() {
  pool = new Pool({
    connectionString: config.database.url,
    min: 2,
    max: 20,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
  });

  await pool.query("SELECT 1");
  db = drizzle(pool, { schema });
  return db;
}

export function getDb() {
  if (!db) throw new Error("Database not initialized. Call connectDatabase() first.");
  return db;
}

export function getPool() {
  if (!pool) throw new Error("Pool not initialized.");
  return pool;
}
