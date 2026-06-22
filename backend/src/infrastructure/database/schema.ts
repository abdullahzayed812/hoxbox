import { pgTable, uuid, varchar, text, boolean, timestamp, integer, jsonb, pgEnum } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";

// ─── Enums ───────────────────────────────────────────────────────────────────
export const worldEnum  = pgEnum("world",  ["classic","boy","girl","femboy"]);
export const roleEnum   = pgEnum("role",   ["user","admin","moderator"]);
export const statusEnum = pgEnum("status", ["active","inactive","suspended","deleted"]);

// ─── Users ───────────────────────────────────────────────────────────────────
export const users = pgTable("users", {
  id:           uuid("id").primaryKey().defaultRandom(),
  email:        varchar("email", { length: 255 }).notNull().unique(),
  username:     varchar("username", { length: 50 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role:         roleEnum("role").notNull().default("user"),
  status:       statusEnum("status").notNull().default("active"),
  world:        worldEnum("world").notNull().default("classic"),
  coins:        integer("coins").notNull().default(0),
  level:        integer("level").notNull().default(1),
  xp:           integer("xp").notNull().default(0),
  avatar:       text("avatar"),
  bio:          text("bio"),
  isVerified:   boolean("is_verified").notNull().default(false),
  lastLoginAt:  timestamp("last_login_at"),
  createdAt:    timestamp("created_at").notNull().defaultNow(),
  updatedAt:    timestamp("updated_at").notNull().defaultNow(),
});

// ─── Series ──────────────────────────────────────────────────────────────────
export const series = pgTable("series", {
  id:           uuid("id").primaryKey().defaultRandom(),
  title:        varchar("title", { length: 200 }).notNull(),
  description:  text("description").notNull(),
  coverImage:   text("cover_image"),
  world:        worldEnum("world").notNull().default("classic"),
  genres:       text("genres").array().notNull().default(sql`'{}'::text[]`),
  tags:         text("tags").array().notNull().default(sql`'{}'::text[]`),
  status:       statusEnum("status").notNull().default("active"),
  totalEpisodes:integer("total_episodes").notNull().default(0),
  views:        integer("views").notNull().default(0),
  likes:        integer("likes").notNull().default(0),
  rating:       integer("rating").notNull().default(0),
  isPremium:    boolean("is_premium").notNull().default(false),
  metadata:     jsonb("metadata").default({}),
  publishedAt:  timestamp("published_at"),
  createdAt:    timestamp("created_at").notNull().defaultNow(),
  updatedAt:    timestamp("updated_at").notNull().defaultNow(),
});

// ─── Episodes ────────────────────────────────────────────────────────────────
export const episodes = pgTable("episodes", {
  id:          uuid("id").primaryKey().defaultRandom(),
  seriesId:    uuid("series_id").notNull().references(() => series.id, { onDelete: "cascade" }),
  number:      integer("number").notNull(),
  title:       varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  videoUrl:    text("video_url"),
  duration:    integer("duration"),
  isFree:      boolean("is_free").notNull().default(false),
  coinCost:    integer("coin_cost").notNull().default(0),
  adRequired:  boolean("ad_required").notNull().default(true),
  views:       integer("views").notNull().default(0),
  status:      statusEnum("status").notNull().default("active"),
  publishedAt: timestamp("published_at"),
  createdAt:   timestamp("created_at").notNull().defaultNow(),
  updatedAt:   timestamp("updated_at").notNull().defaultNow(),
});

// ─── Transactions ─────────────────────────────────────────────────────────────
export const transactions = pgTable("transactions", {
  id:        uuid("id").primaryKey().defaultRandom(),
  userId:    uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  type:      varchar("type", { length: 50 }).notNull(),
  amount:    integer("amount").notNull(),
  reference: text("reference"),
  metadata:  jsonb("metadata").default({}),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ─── Subscriptions ────────────────────────────────────────────────────────────
export const subscriptions = pgTable("subscriptions", {
  id:                  uuid("id").primaryKey().defaultRandom(),
  userId:              uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  stripeCustomerId:    text("stripe_customer_id"),
  stripeSubscriptionId:text("stripe_subscription_id"),
  stripePriceId:       text("stripe_price_id").notNull(),
  status:              varchar("status", { length: 20 }).notNull().default("active"),
  currentPeriodEnd:    timestamp("current_period_end"),
  cancelAtPeriodEnd:  boolean("cancel_at_period_end").notNull().default(false),
  createdAt:           timestamp("created_at").notNull().defaultNow(),
  updatedAt:           timestamp("updated_at").notNull().defaultNow(),
});

// ─── Audit Logs ───────────────────────────────────────────────────────────────
export const auditLogs = pgTable("audit_logs", {
  id:         uuid("id").primaryKey().defaultRandom(),
  userId:     uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  action:     varchar("action", { length: 100 }).notNull(),
  resource:   varchar("resource", { length: 50 }).notNull(),
  resourceId: text("resource_id"),
  oldValue:   jsonb("old_value").default({}),
  newValue:   jsonb("new_value").default({}),
  ipAddress:  text("ip_address"),
  userAgent:  text("user_agent"),
  createdAt:  timestamp("created_at").notNull().defaultNow(),
});

// ─── Notifications ────────────────────────────────────────────────────────────
export const notifications = pgTable("notifications", {
  id:         uuid("id").primaryKey().defaultRandom(),
  userId:     uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  type:       varchar("type", { length: 50 }).notNull(),
  title:      varchar("title", { length: 200 }).notNull(),
  message:    text("message").notNull(),
  data:       jsonb("data").default({}),
  isRead:     boolean("is_read").notNull().default(false),
  readAt:     timestamp("read_at"),
  createdAt:  timestamp("created_at").notNull().defaultNow(),
});

// ─── Watch History ────────────────────────────────────────────────────────────
export const watchHistory = pgTable("watch_history", {
  id:         uuid("id").primaryKey().defaultRandom(),
  userId:     uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  episodeId:  uuid("episode_id").notNull().references(() => episodes.id, { onDelete: "cascade" }),
  progress:   integer("progress").notNull().default(0),
  completed:  boolean("completed").notNull().default(false),
  watchedAt:  timestamp("watched_at").notNull().defaultNow(),
});

// ─── Zod Schemas ─────────────────────────────────────────────────────────────
export const insertUserSchema   = createInsertSchema(users);
export const selectUserSchema   = createSelectSchema(users);
export const insertSeriesSchema = createInsertSchema(series);
export const selectSeriesSchema = createSelectSchema(series);
