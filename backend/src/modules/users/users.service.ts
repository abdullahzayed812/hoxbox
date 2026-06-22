import { eq } from "drizzle-orm";
import { getDb } from "../../infrastructure/database/connection";
import { users, watchHistory, episodes, series } from "../../infrastructure/database/schema";
import { NotFoundError } from "../../middleware/errorHandler";

export class UsersService {
  async findById(id: string) {
    const db = getDb();
    const [user] = await db.select({
      id: users.id, email: users.email, username: users.username,
      role: users.role, status: users.status, world: users.world,
      coins: users.coins, level: users.level, xp: users.xp,
      avatar: users.avatar, bio: users.bio,
      isVerified: users.isVerified, createdAt: users.createdAt,
    }).from(users).where(eq(users.id, id)).limit(1);

    if (!user) throw new NotFoundError("User");
    return user;
  }

  async update(id: string, data: Partial<{ username: string; bio: string; avatar: string }>) {
    const db = getDb();
    const [updated] = await db.update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    if (!updated) throw new NotFoundError("User");
    return updated;
  }

  async softDelete(id: string): Promise<void> {
    const db = getDb();
    await db.update(users).set({ status: "deleted", updatedAt: new Date() }).where(eq(users.id, id));
  }

  async getWatchHistory(userId: string) {
    const db = getDb();
    return db.select({
      episodeId: watchHistory.episodeId,
      progress:  watchHistory.progress,
      completed: watchHistory.completed,
      watchedAt: watchHistory.watchedAt,
      episodeTitle:  episodes.title,
      episodeNumber: episodes.number,
      seriesTitle:   series.title,
    })
    .from(watchHistory)
    .innerJoin(episodes, eq(watchHistory.episodeId, episodes.id))
    .innerJoin(series,   eq(episodes.seriesId, series.id))
    .where(eq(watchHistory.userId, userId))
    .orderBy(watchHistory.watchedAt)
    .limit(50);
  }

  async updateWorld(id: string, world: "classic"|"boy"|"girl"|"femboy") {
    const db = getDb();
    const [updated] = await db.update(users).set({ world, updatedAt: new Date() }).where(eq(users.id, id)).returning();
    return updated;
  }
}
