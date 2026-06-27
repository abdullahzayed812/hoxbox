import { eq, and } from "drizzle-orm";
import { validate as isUuid } from "uuid";
import { getDb } from "../../infrastructure/database/connection";
import { episodes, watchHistory, users, transactions } from "../../infrastructure/database/schema";
import { AppError, NotFoundError } from "../../middleware/errorHandler";

export class EpisodesService {
  async findBySeriesId(seriesId: string) {
    if (!isUuid(seriesId)) return [];
    const db = getDb();
    return db.select().from(episodes).where(eq(episodes.seriesId, seriesId)).orderBy(episodes.number);
  }

  async findByNumber(seriesId: string, number: number) {
    if (!isUuid(seriesId)) throw new NotFoundError("Episode");
    const db = getDb();
    const [ep] = await db.select().from(episodes)
      .where(and(eq(episodes.seriesId, seriesId), eq(episodes.number, number))).limit(1);
    if (!ep) throw new NotFoundError("Episode");
    return ep;
  }

  async unlock(episodeId: string, userId: string, method: "coins"|"ad") {
    if (!isUuid(episodeId)) throw new NotFoundError("Episode");
    const db = getDb();
    const [ep] = await db.select().from(episodes).where(eq(episodes.id, episodeId)).limit(1);
    if (!ep) throw new NotFoundError("Episode");

    if (method === "coins") {
      const [user] = await db.select().from(users).where(eq(users.id, userId)).limit(1);
      if (!user) throw new NotFoundError("User");
      if (user.coins < ep.coinCost) throw new AppError(402, "Insufficient coins", "INSUFFICIENT_COINS");

      await db.update(users).set({ coins: user.coins - ep.coinCost }).where(eq(users.id, userId));
      await db.insert(transactions).values({
        userId, type: "episode_unlock", amount: -ep.coinCost,
        reference: episodeId, metadata: { method: "coins" },
      });
    } else if (method === "ad") {
      const COIN_REWARD = 100;
      const [user] = await db.select().from(users).where(eq(users.id, userId)).limit(1);
      await db.update(users).set({ coins: (user?.coins ?? 0) + COIN_REWARD }).where(eq(users.id, userId));
      await db.insert(transactions).values({
        userId, type: "ad_reward", amount: COIN_REWARD, reference: episodeId,
      });
    }

    return { unlocked: true, episodeId };
  }

  async recordWatch(episodeId: string, userId: string, progress: number) {
    if (!isUuid(episodeId)) throw new NotFoundError("Episode");
    const db = getDb();
    const completed = progress >= 90;

    const existing = await db.select().from(watchHistory)
      .where(and(eq(watchHistory.userId, userId), eq(watchHistory.episodeId, episodeId))).limit(1);

    if (existing.length) {
      await db.update(watchHistory).set({ progress, completed, watchedAt: new Date() })
        .where(and(eq(watchHistory.userId, userId), eq(watchHistory.episodeId, episodeId)));
    } else {
      await db.insert(watchHistory).values({ userId, episodeId, progress, completed });
    }

    if (completed) {
      const COIN_REWARD = 100;
      const [user] = await db.select().from(users).where(eq(users.id, userId)).limit(1);
      await db.update(users).set({ coins: (user?.coins ?? 0) + COIN_REWARD }).where(eq(users.id, userId));
      await db.insert(transactions).values({ userId, type: "episode_complete", amount: COIN_REWARD, reference: episodeId });
    }

    await db.update(episodes).set({ views: episodes.views }).where(eq(episodes.id, episodeId));
    return { recorded: true, completed, coinsEarned: completed ? 100 : 0 };
  }
}
