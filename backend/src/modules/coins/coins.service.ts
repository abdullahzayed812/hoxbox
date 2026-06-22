import { eq, desc } from "drizzle-orm";
import { getDb } from "../../infrastructure/database/connection";
import { users, transactions } from "../../infrastructure/database/schema";
import { AppError, NotFoundError } from "../../middleware/errorHandler";
import { cache } from "../../infrastructure/cache/redis";

const DAILY_REWARDS = [50, 75, 100, 150, 200, 300, 500];

export class CoinsService {
  async getBalance(userId: string) {
    const db = getDb();
    const [user] = await db.select({ coins: users.coins, level: users.level, xp: users.xp })
      .from(users).where(eq(users.id, userId)).limit(1);
    if (!user) throw new NotFoundError("User");
    return user;
  }

  async claimDailyReward(userId: string) {
    const cacheKey = `daily_reward:${userId}:${new Date().toISOString().split("T")[0]}`;
    const alreadyClaimed = await cache.get(cacheKey);
    if (alreadyClaimed) throw new AppError(400, "Daily reward already claimed", "ALREADY_CLAIMED");

    const streakKey = `streak:${userId}`;
    const streak = ((await cache.get<number>(streakKey)) ?? 0) % 7;
    const reward = DAILY_REWARDS[streak] ?? 50;

    const db = getDb();
    const [user] = await db.select({ coins: users.coins }).from(users).where(eq(users.id, userId)).limit(1);
    await db.update(users).set({ coins: (user?.coins ?? 0) + reward }).where(eq(users.id, userId));
    await db.insert(transactions).values({ userId, type: "daily_reward", amount: reward });

    await cache.set(cacheKey, true, 86400);
    await cache.set(streakKey, streak + 1, 172800);

    return { reward, newStreak: streak + 1, coins: (user?.coins ?? 0) + reward };
  }

  async getTransactions(userId: string) {
    const db = getDb();
    return db.select().from(transactions)
      .where(eq(transactions.userId, userId))
      .orderBy(desc(transactions.createdAt))
      .limit(50);
  }
}
