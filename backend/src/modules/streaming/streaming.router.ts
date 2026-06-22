import { Router, Request, Response } from "express";
import { authenticate } from "../../middleware/auth";
import { AppError } from "../../middleware/errorHandler";
import { getDb } from "../../infrastructure/database/connection";
import { episodes, series, watchHistory } from "../../infrastructure/database/schema";
import { eq, and } from "drizzle-orm";
import { logger } from "../../infrastructure/logger";

const router = Router();

// Video streaming configuration
const STREAM_CONFIG = {
  chunkSize: 1024 * 1024, // 1MB chunks
  maxBitrate: 5000000, // 5 Mbps
  supportedFormats: ["mp4", "webm", "m3u8"],
  cdnBaseUrl: process.env.CDN_BASE_URL || "https://cdn.hoxbox.tv",
};

// Get streaming URL for an episode
router.get(
  "/:episodeId/stream",
  authenticate,
  async (req: Request, res: Response) => {
    try {
      const { episodeId } = req.params;
      const { quality = "auto" } = req.query;
      const userId = req.user!.userId;

      const db = getDb();

      // Get episode with series info
      const [episode] = await db
        .select({
          id: episodes.id,
          title: episodes.title,
          videoUrl: episodes.videoUrl,
          seriesId: episodes.seriesId,
          isFree: episodes.isFree,
          coinCost: episodes.coinCost,
        })
        .from(episodes)
        .where(eq(episodes.id, episodeId))
        .limit(1);

      if (!episode) {
        throw new AppError(404, "Episode not found", "NOT_FOUND");
      }

      // Check if user can access this episode
      if (!episode.isFree) {
        // Check if user has purchased or has premium subscription
        // For now, we'll allow access (actual implementation would check transactions/subscription)
      }

      // Generate stream URLs for different qualities
      const streamUrls = {
        auto: `${STREAM_CONFIG.cdnBaseUrl}/videos/${episodeId}/playlist.m3u8`,
        "1080p": `${STREAM_CONFIG.cdnBaseUrl}/videos/${episodeId}/1080p.m3u8`,
        "720p": `${STREAM_CONFIG.cdnBaseUrl}/videos/${episodeId}/720p.m3u8`,
        "480p": `${STREAM_CONFIG.cdnBaseUrl}/videos/${episodeId}/480p.m3u8`,
        "360p": `${STREAM_CONFIG.cdnBaseUrl}/videos/${episodeId}/360p.m3u8`,
      };

      // Record view
      await db
        .update(episodes)
        .set({ views: episodes.views + 1 })
        .where(eq(episodes.id, episodeId));

      // Create watch history entry
      await db.insert(watchHistory).values({
        userId,
        episodeId,
        progress: 0,
        completed: false,
      });

      logger.info(`Streaming episode ${episodeId} for user ${userId}`);

      res.json({
        success: true,
        data: {
          episodeId: episode.id,
          title: episode.title,
          streamUrl: streamUrls[quality as keyof typeof streamUrls] || streamUrls.auto,
          qualities: Object.keys(streamUrls),
          expires: Date.now() + 3600000, // 1 hour
        },
      });
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError(500, "Failed to get stream URL", "STREAM_ERROR");
    }
  }
);

// Get HLS manifest (simplified)
router.get(
  "/:episodeId/manifest",
  authenticate,
  async (req: Request, res: Response) => {
    try {
      const { episodeId } = req.params;

      // In production, this would generate actual HLS manifest
      const manifest = `#EXTM3U
#EXT-X-VERSION:3
#EXT-X-STREAM-INF:BANDWIDTH=2000000,RESOLUTION=1280x720
720p.m3u8
#EXT-X-STREAM-INF:BANDWIDTH=1000000,RESOLUTION=854x480
480p.m3u8
#EXT-X-STREAM-INF:BANDWIDTH=500000,RESOLUTION=640x360
360p.m3u8`;

      res.setHeader("Content-Type", "application/vnd.apple.mpegurl");
      res.send(manifest);
    } catch (error) {
      throw new AppError(500, "Failed to get manifest", "MANIFEST_ERROR");
    }
  }
);

// Report streaming quality metrics
router.post(
  "/:episodeId/quality",
  authenticate,
  async (req: Request, res: Response) => {
    try {
      const { episodeId } = req.params;
      const { bitrate, resolution, bufferHealth, startupTime } = req.body;
      const userId = req.user!.userId;

      // Log quality metrics for analytics
      logger.info(`Quality metrics for episode ${episodeId}:`, {
        userId,
        bitrate,
        resolution,
        bufferHealth,
        startupTime,
      });

      res.json({ success: true, data: { recorded: true } });
    } catch (error) {
      throw new AppError(500, "Failed to record quality metrics", "METRICS_ERROR");
    }
  }
);

// Get recommended episodes based on viewing history
router.get(
  "/recommendations",
  authenticate,
  async (req: Request, res: Response) => {
    try {
      const userId = req.user!.userId;
      const { limit = 10 } = req.query;
      const db = getDb();

      // Get user's watch history to find genres/worlds they like
      const history = await db
        .select({
          seriesId: watchHistory.episodeId,
          world: series.world,
          genres: series.genres,
        })
        .from(watchHistory)
        .innerJoin(episodes, eq(watchHistory.episodeId, episodes.id))
        .innerJoin(series, eq(episodes.seriesId, series.id))
        .where(eq(watchHistory.userId, userId))
        .limit(20);

      // Get recommendations (simplified - in production use ML)
      const recommendations = await db
        .select()
        .from(series)
        .orderBy(episodes.views)
        .limit(Number(limit));

      res.json({ success: true, data: recommendations });
    } catch (error) {
      throw new AppError(500, "Failed to get recommendations", "RECOMMENDATIONS_ERROR");
    }
  }
);

export const streamingRouter = router;