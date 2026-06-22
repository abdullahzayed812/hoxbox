import { Router, Request, Response } from "express";
import { authenticate } from "../../middleware/auth";
import { AppError } from "../../middleware/errorHandler";
import { getDb } from "../../infrastructure/database/connection";
import { series, episodes } from "../../infrastructure/database/schema";
import { eq, ilike, or, desc, sql, and } from "drizzle-orm";

const router = Router();

// Full-text search across series and episodes
router.get(
  "/",
  authenticate,
  async (req: Request, res: Response) => {
    try {
      const { q, type, world, genre, limit = 20, page = 1 } = req.query;

      if (!q || (q as string).length < 2) {
        throw new AppError(400, "Search query must be at least 2 characters", "INVALID_QUERY");
      }

      const db = getDb();
      const searchTerm = `%${q}%`;
      const offset = (Number(page) - 1) * Number(limit);

      let results: any = {
        series: [],
        episodes: [],
      };

      // Search series
      if (!type || type === "series") {
        let seriesConditions: any[] = [
          or(
            ilike(series.title, searchTerm),
            ilike(series.description, searchTerm)
          ),
        ];

        if (world) seriesConditions.push(eq(series.world, world as any));

        results.series = await db
          .select({
            id: series.id,
            title: series.title,
            description: series.description,
            coverImage: series.coverImage,
            world: series.world,
            genres: series.genres,
            totalEpisodes: series.totalEpisodes,
            views: series.views,
            likes: series.likes,
            rating: series.rating,
            isPremium: series.isPremium,
          })
          .from(series)
          .where(and(...seriesConditions))
          .orderBy(desc(series.views), desc(series.likes))
          .limit(Number(limit))
          .offset(offset);
      }

      // Search episodes
      if (!type || type === "episodes") {
        results.episodes = await db
          .select({
            id: episodes.id,
            seriesId: episodes.seriesId,
            number: episodes.number,
            title: episodes.title,
            description: episodes.description,
            duration: episodes.duration,
            views: episodes.views,
          })
          .from(episodes)
          .innerJoin(series, eq(episodes.seriesId, series.id))
          .where(
            and(
              or(
                ilike(episodes.title, searchTerm),
                ilike(episodes.description, searchTerm)
              ),
              world ? eq(series.world, world as any) : undefined
            )
          )
          .orderBy(desc(episodes.views))
          .limit(Number(limit))
          .offset(offset);
      }

      res.json({
        success: true,
        data: {
          query: q,
          results,
          pagination: {
            page: Number(page),
            limit: Number(limit),
          },
        },
      });
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError(500, "Search failed", "SEARCH_ERROR");
    }
  }
);

// Search suggestions
router.get(
  "/suggestions",
  async (req: Request, res: Response) => {
    try {
      const { q, limit = 10 } = req.query;

      if (!q || (q as string).length < 2) {
        return res.json({ success: true, data: [] });
      }

      const db = getDb();
      const searchTerm = `${q}%`;

      const suggestions = await db
        .select({
          id: series.id,
          title: series.title,
          coverImage: series.coverImage,
          world: series.world,
        })
        .from(series)
        .where(ilike(series.title, searchTerm))
        .orderBy(desc(series.views))
        .limit(Number(limit));

      res.json({ success: true, data: suggestions });
    } catch (error) {
      throw new AppError(500, "Suggestions failed", "SUGGESTIONS_ERROR");
    }
  }
);

// Trending searches
router.get(
  "/trending",
  async (req: Request, res: Response) => {
    try {
      const trending = [
        { term: "romance", count: 15420 },
        { term: "action", count: 12350 },
        { term: "drama", count: 11200 },
        { term: "comedy", count: 9800 },
        { term: "fantasy", count: 8500 },
      ];

      res.json({ success: true, data: trending });
    } catch (error) {
      throw new AppError(500, "Failed to fetch trending", "TRENDING_ERROR");
    }
  }
);

export const searchRouter = router;