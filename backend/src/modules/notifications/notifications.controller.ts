/**
 * HOXBOX - Notifications Controller
 * API endpoints for User Notifications
 */

import { Request, Response } from 'express';
import { notificationService } from './notifications.service';

// Get all notifications
export const getNotifications = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'anonymous';
    const { unreadOnly, limit, offset } = req.query;

    const result = await notificationService.getNotifications(userId, {
      unreadOnly: unreadOnly === 'true',
      limit: limit ? parseInt(limit as string) : 20,
      offset: offset ? parseInt(offset as string) : 0,
    });

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('Error getting notifications:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get notifications',
    });
  }
};

// Get single notification
export const getNotification = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'anonymous';
    const { notificationId } = req.params;

    const notification = await notificationService.getNotification(userId, notificationId);

    if (!notification) {
      res.status(404).json({
        success: false,
        error: 'Notification not found',
      });
      return;
    }

    res.json({
      success: true,
      data: notification,
    });
  } catch (error) {
    console.error('Error getting notification:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get notification',
    });
  }
};

// Mark as read
export const markAsRead = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'anonymous';
    const { notificationId } = req.params;

    const notification = await notificationService.markAsRead(userId, notificationId);

    if (!notification) {
      res.status(404).json({
        success: false,
        error: 'Notification not found',
      });
      return;
    }

    res.json({
      success: true,
      data: notification,
    });
  } catch (error) {
    console.error('Error marking notification as read:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to mark notification as read',
    });
  }
};

// Mark all as read
export const markAllAsRead = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'anonymous';
    const count = await notificationService.markAllAsRead(userId);

    res.json({
      success: true,
      data: { markedCount: count },
    });
  } catch (error) {
    console.error('Error marking all notifications as read:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to mark all notifications as read',
    });
  }
};

// Delete notification
export const deleteNotification = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'anonymous';
    const { notificationId } = req.params;

    const deleted = await notificationService.deleteNotification(userId, notificationId);

    if (!deleted) {
      res.status(404).json({
        success: false,
        error: 'Notification not found',
      });
      return;
    }

    res.json({
      success: true,
      message: 'Notification deleted',
    });
  } catch (error) {
    console.error('Error deleting notification:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete notification',
    });
  }
};

// Delete all read
export const deleteAllRead = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'anonymous';
    const count = await notificationService.deleteAllRead(userId);

    res.json({
      success: true,
      data: { deletedCount: count },
    });
  } catch (error) {
    console.error('Error deleting read notifications:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete read notifications',
    });
  }
};

// Get preferences
export const getPreferences = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'anonymous';
    const prefs = await notificationService.getPreferences(userId);

    res.json({
      success: true,
      data: prefs,
    });
  } catch (error) {
    console.error('Error getting preferences:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get preferences',
    });
  }
};

// Update preferences
export const updatePreferences = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'anonymous';
    const updates = req.body;

    const prefs = await notificationService.updatePreferences(userId, updates);

    res.json({
      success: true,
      data: prefs,
    });
  } catch (error) {
    console.error('Error updating preferences:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update preferences',
    });
  }
};

// Admin: Send notification to user
export const sendToUser = async (req: Request, res: Response) => {
  try {
    const { userId, type, title, message, data } = req.body;

    if (!userId || !type || !title || !message) {
      res.status(400).json({
        success: false,
        error: 'userId, type, title, and message are required',
      });
      return;
    }

    const notification = await notificationService.createNotification(userId, {
      type,
      title,
      message,
      data,
    });

    res.json({
      success: true,
      data: notification,
    });
  } catch (error) {
    console.error('Error sending notification:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to send notification',
    });
  }
};

// Admin: Broadcast notification
export const broadcast = async (req: Request, res: Response) => {
  try {
    const { userIds, type, title, message, data } = req.body;

    if (!type || !title || !message) {
      res.status(400).json({
        success: false,
        error: 'type, title, and message are required',
      });
      return;
    }

    // If userIds not provided, this would broadcast to all users
    // For now, just send to specified users
    const sentTo: string[] = [];
    
    if (userIds && Array.isArray(userIds)) {
      for (const uid of userIds) {
        await notificationService.createNotification(uid, {
          type,
          title,
          message,
          data,
        });
        sentTo.push(uid);
      }
    }

    res.json({
      success: true,
      data: { sentTo, count: sentTo.length },
    });
  } catch (error) {
    console.error('Error broadcasting notification:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to broadcast notification',
    });
  }
};

export default {
  getNotifications,
  getNotification,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  deleteAllRead,
  getPreferences,
  updatePreferences,
  sendToUser,
  broadcast,
};