import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import bcrypt from "bcryptjs";
import * as schema from "./schema";
import { config } from "../../config/env";

const pool = new Pool({ connectionString: config.database.url });
const db = drizzle(pool, { schema });

async function seed() {
  console.log("🌱 Seeding database...");

  // ─── Clear existing data (order matters due to FK constraints) ──────────────
  await db.delete(schema.watchHistory);
  await db.delete(schema.notifications);
  await db.delete(schema.auditLogs);
  await db.delete(schema.transactions);
  await db.delete(schema.subscriptions);
  await db.delete(schema.episodes);
  await db.delete(schema.series);
  await db.delete(schema.users);
  console.log("  🗑️  Cleared existing data");

  // ─── Users ─────────────────────────────────────────────────────────────────
  const passwordHash = await bcrypt.hash("Password123!", 10);

  const [admin, mod, user1, user2] = await db
    .insert(schema.users)
    .values([
      {
        email: "admin@hoxbox.tv",
        username: "admin",
        passwordHash,
        role: "admin",
        status: "active",
        world: "classic",
        coins: 10000,
        level: 50,
        xp: 99999,
        isVerified: true,
      },
      {
        email: "mod@hoxbox.tv",
        username: "moderator",
        passwordHash,
        role: "moderator",
        status: "active",
        world: "classic",
        coins: 5000,
        level: 20,
        xp: 15000,
        isVerified: true,
      },
      {
        email: "alice@example.com",
        username: "alice",
        passwordHash,
        role: "user",
        status: "active",
        world: "girl",
        coins: 250,
        level: 5,
        xp: 1200,
        isVerified: true,
        bio: "Anime fan 🎌",
      },
      {
        email: "bob@example.com",
        username: "bob",
        passwordHash,
        role: "user",
        status: "active",
        world: "boy",
        coins: 75,
        level: 2,
        xp: 300,
        isVerified: false,
      },
    ])
    .returning();

  console.log(`  ✅ ${4} users`);

  // ─── Series ────────────────────────────────────────────────────────────────
  const [series1, series2, series3] = await db
    .insert(schema.series)
    .values([
      {
        title: "Shadow Academy",
        description: "A group of students discover their school hides a secret academy for gifted fighters.",
        world: "classic",
        genres: ["action", "fantasy"],
        tags: ["magic", "school", "adventure"],
        status: "active",
        totalEpisodes: 12,
        views: 45200,
        likes: 3800,
        rating: 87,
        isPremium: false,
        publishedAt: new Date("2024-01-15"),
      },
      {
        title: "Neon Hearts",
        description: "A cyberpunk romance set in 2087 Neo-Tokyo.",
        world: "girl",
        genres: ["romance", "sci-fi"],
        tags: ["cyberpunk", "future", "love"],
        status: "active",
        totalEpisodes: 8,
        views: 31000,
        likes: 5100,
        rating: 92,
        isPremium: true,
        publishedAt: new Date("2024-03-01"),
      },
      {
        title: "Iron Legends",
        description: "Warriors compete in an inter-dimensional tournament for ultimate glory.",
        world: "boy",
        genres: ["action", "sports"],
        tags: ["tournament", "fighting", "rivals"],
        status: "active",
        totalEpisodes: 24,
        views: 88700,
        likes: 9200,
        rating: 95,
        isPremium: false,
        publishedAt: new Date("2023-11-10"),
      },
    ])
    .returning();

  console.log(`  ✅ ${3} series`);

  // ─── Episodes ──────────────────────────────────────────────────────────────
  const episodeRows: (typeof schema.episodes.$inferInsert)[] = [];

  const shadowEps = ["The Awakening", "First Trial", "Hidden Depths", "Rivals"];
  const shadowDates = ["2024-01-15", "2024-01-22", "2024-01-29", "2024-02-05"];
  shadowEps.forEach((title, i) => {
    episodeRows.push({
      seriesId: series1.id,
      number: i + 1,
      title,
      description: `Episode ${i + 1} of Shadow Academy.`,
      videoUrl: `https://cdn.hoxbox.tv/shadow-academy/ep${i + 1}.mp4`,
      duration: 1320 + i * 60,
      isFree: i === 0,
      coinCost: i === 0 ? 0 : 10,
      adRequired: i !== 0,
      views: Math.floor(Math.random() * 20000) + 5000,
      status: "active",
      publishedAt: new Date(shadowDates[i]),
    });
  });

  const neonEps = ["Connection", "Static", "Firewall"];
  const neonDates = ["2024-03-01", "2024-03-08", "2024-03-15"];
  neonEps.forEach((title, i) => {
    episodeRows.push({
      seriesId: series2.id,
      number: i + 1,
      title,
      description: `Episode ${i + 1} of Neon Hearts.`,
      videoUrl: `https://cdn.hoxbox.tv/neon-hearts/ep${i + 1}.mp4`,
      duration: 1560 + i * 30,
      isFree: i === 0,
      coinCost: i === 0 ? 0 : 15,
      adRequired: false,
      views: Math.floor(Math.random() * 15000) + 3000,
      status: "active",
      publishedAt: new Date(neonDates[i]),
    });
  });

  await db.insert(schema.episodes).values(episodeRows);
  console.log(`  ✅ ${episodeRows.length} episodes`);

  // ─── Transactions ──────────────────────────────────────────────────────────
  await db.insert(schema.transactions).values([
    { userId: user1.id, type: "coin_purchase", amount: 500, reference: "stripe_pi_test_001" },
    { userId: user1.id, type: "episode_unlock", amount: -10, reference: `ep_${shadowEps[1]}` },
    { userId: user2.id, type: "coin_purchase", amount: 100, reference: "stripe_pi_test_002" },
  ]);
  console.log(`  ✅ 3 transactions`);

  // ─── Notifications ─────────────────────────────────────────────────────────
  await db.insert(schema.notifications).values([
    {
      userId: user1.id,
      type: "new_episode",
      title: "New Episode Available",
      message: "Shadow Academy Episode 2 is now live!",
      data: { seriesId: series1.id },
    },
    {
      userId: user1.id,
      type: "coins_received",
      title: "Coins Added",
      message: "500 coins have been added to your account.",
    },
    {
      userId: user2.id,
      type: "welcome",
      title: "Welcome to HOXBOX!",
      message: "Start watching your favourite series now.",
    },
  ]);
  console.log(`  ✅ 3 notifications`);

  // ─── Audit Logs ────────────────────────────────────────────────────────────
  await db.insert(schema.auditLogs).values([
    {
      userId: admin.id,
      action: "create",
      resource: "series",
      resourceId: series1.id,
      newValue: { title: series1.title },
    },
    {
      userId: admin.id,
      action: "create",
      resource: "series",
      resourceId: series2.id,
      newValue: { title: series2.title },
    },
  ]);
  console.log(`  ✅ 2 audit logs`);

  console.log("\n✨ Seed complete!");
  await pool.end();
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  pool.end();
  process.exit(1);
});
