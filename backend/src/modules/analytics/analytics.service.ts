import { sql, count } from "drizzle-orm";
import { getDb } from "../../infrastructure/database/connection";
import { users, series, episodes, transactions } from "../../infrastructure/database/schema";

export class AnalyticsService {
  async getDashboardStats() {
    const db = getDb();
    const [[totalUsers], [totalSeries], [totalEpisodes], [totalTransactions]] = await Promise.all([
      db.select({ count: count() }).from(users),
      db.select({ count: count() }).from(series),
      db.select({ count: count() }).from(episodes),
      db.select({ count: count() }).from(transactions),
    ]);
    return {
      totalUsers:        totalUsers?.count ?? 0,
      totalSeries:       totalSeries?.count ?? 0,
      totalEpisodes:     totalEpisodes?.count ?? 0,
      totalTransactions: totalTransactions?.count ?? 0,
    };
  }

  async getContentStats() {
    const db = getDb();
    return db.select({
      world: series.world,
      count: count(),
      totalViews: sql<number>`sum(${series.views})`,
      totalLikes: sql<number>`sum(${series.likes})`,
    }).from(series).groupBy(series.world);
  }

  async getUserStats() {
    const db = getDb();
    return db.select({
      world: users.world,
      count: count(),
      totalCoins: sql<number>`sum(${users.coins})`,
      avgLevel:   sql<number>`avg(${users.level})`,
    }).from(users).groupBy(users.world);
  }
}
