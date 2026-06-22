import { Router, Request, Response } from "express";
import { authenticate } from "../../middleware/auth";
import { AppError } from "../../middleware/errorHandler";
import { getDb } from "../../infrastructure/database/connection";
import { notifications, users } from "../../infrastructure/database/schema";
import { eq, desc, and, sql } from "drizzle-orm";

const router = Router();

// Notification types
export type NotificationType = 
  | "daily_reward" 
  | "new_episode" 
  | "subscription" 
  | "coins" 
  | "system" 
  | "achievement";

// Get user notifications
router.get(
  "/",
  authenticate,
  async (req: Request, res: Response) => {
    try {
      const userId = req.user!.userId;
      const limit = parseInt(req.query.limit as string) || 20;
      const unreadOnly = req.query.unread === "true";

      const db = getDb();
      let query = db
        .select()
        .from(notifications)
        .where(eq(notifications.userId, userId))
        .orderBy(desc(notifications.createdAt))
        .limit(limit);

      if (unreadOnly) {
        query = db
          .select()
          .from(notifications)
          .where(and(eq(notifications.userId, userId), eq(notifications.isRead, false)))
          .orderBy(desc(notifications.createdAt))
          .limit(limit);
      }

      const result = await query;
      
      // Get unread count
      const [countResult] = await db
        .select({ count: sql<number>`count(*)` })
        .from(notifications)
        .where(and(eq(notifications.userId, userId), eq(notifications.isRead, false)));

      res.json({
        success: true,
        data: {
          notifications: result,
          unreadCount: countResult?.count || 0,
        },
      });
    } catch (error) {
      throw new AppError(500, "Failed to fetch notifications", "NOTIFICATION_ERROR");
    }
  }
);

// Mark notification as read
router.patch(
  "/:id/read",
  authenticate,
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const userId = req.user!.userId;
      const db = getDb();

      await db
        .update(notifications)
        .set({ isRead: true, readAt: new Date() })
        .where(and(eq(notifications.id, id), eq(notifications.userId, userId)));

      res.json({ success: true, data: { id, isRead: true } });
    } catch (error) {
      throw new AppError(500, "Failed to mark notification as read", "NOTIFICATION_ERROR");
    }
  }
);

// Mark all notifications as read
router.post(
  "/mark-all-read",
  authenticate,
  async (req: Request, res: Response) => {
    try {
      const userId = req.user!.userId;
      const db = getDb();

      await db
        .update(notifications)
        .set({ isRead: true, readAt: new Date() })
        .where(and(eq(notifications.userId, userId), eq(notifications.isRead, false)));

      res.json({ success: true, data: { message: "All notifications marked as read" } });
    } catch (error) {
      throw new AppError(500, "Failed to mark all notifications as read", "NOTIFICATION_ERROR");
    }
  }
);

// Delete notification
router.delete(
  "/:id",
  authenticate,
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const userId = req.user!.userId;
      const db = getDb();

      await db
        .delete(notifications)
        .where(and(eq(notifications.id, id), eq(notifications.userId, userId)));

      res.json({ success: true, data: { id } });
    } catch (error) {
      throw new AppError(500, "Failed to delete notification", "NOTIFICATION_ERROR");
    }
  }
);

// Update notification preferences
router.patch(
  "/preferences",
  authenticate,
  async (req: Request, res: Response) => {
    try {
      const userId = req.user!.userId;
      const { pushEnabled, emailEnabled, types } = req.body;
      const db = getDb();

      await db
        .update(users)
        .set({ 
          notificationPreferences: { pushEnabled, emailEnabled, types },
          updatedAt: new Date()
        })
        .where(eq(users.id, userId));

      res.json({ success: true, data: { notificationPreferences: { pushEnabled, emailEnabled, types } } });
    } catch (error) {
      throw new AppError(500, "Failed to update preferences", "PREFERENCES_ERROR");
    }
  }
);

export const notificationsRouter = router;