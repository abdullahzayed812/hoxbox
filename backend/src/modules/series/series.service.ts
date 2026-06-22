import { eq, ilike, or, sql } from "drizzle-orm";
import { getDb } from "../../infrastructure/database/connection";
import { series } from "../../infrastructure/database/schema";
import { NotFoundError } from "../../middleware/errorHandler";

interface FindAllOptions {
  world?: string;
  genre?: string;
  page: number;
  limit: number;
}

export class SeriesService {
  async findAll({ world, genre, page, limit }: FindAllOptions) {
    const db = getDb();
    const offset = (page - 1) * limit;
    const conditions: ReturnType<typeof eq>[] = [];
    if (world) conditions.push(eq(series.world, world as "classic"|"boy"|"girl"|"femboy"));

    const data = await db.select().from(series)
      .where(conditions.length ? conditions[0] : undefined)
      .limit(limit).offset(offset)
      .orderBy(series.createdAt);

    const [{ count }] = await db.select({ count: sql<number>`count(*)` }).from(series);
    return { data, pagination: { page, limit, total: Number(count), pages: Math.ceil(Number(count)/limit) } };
  }

  async search(query: string) {
    const db = getDb();
    return db.select().from(series)
      .where(or(ilike(series.title, `%${query}%`), ilike(series.description, `%${query}%`)))
      .limit(20);
  }

  async findById(id: string) {
    const db = getDb();
    const [s] = await db.select().from(series).where(eq(series.id, id)).limit(1);
    if (!s) throw new NotFoundError("Series");
    return s;
  }

  async create(data: typeof series.$inferInsert) {
    const db = getDb();
    const [s] = await db.insert(series).values(data).returning();
    return s;
  }

  async update(id: string, data: Partial<typeof series.$inferInsert>) {
    const db = getDb();
    const [s] = await db.update(series).set({ ...data, updatedAt: new Date() }).where(eq(series.id, id)).returning();
    if (!s) throw new NotFoundError("Series");
    return s;
  }

  async delete(id: string): Promise<void> {
    const db = getDb();
    await db.update(series).set({ status: "deleted" }).where(eq(series.id, id));
  }

  async like(id: string, _userId: string) {
    const db = getDb();
    const [s] = await db.update(series).set({ likes: sql`${series.likes} + 1` }).where(eq(series.id, id)).returning({ likes: series.likes });
    return s;
  }
}
