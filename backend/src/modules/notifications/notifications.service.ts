/**
 * HOXBOX - Notifications Service
 * Backend API for User Notifications
 */

import { Request, Response } from 'express';

// Types
export interface Notification {
  id: string;
  userId: string;
  type: 'system' | 'achievement' | 'quest' | 'coins' | 'series' | 'promo';
  title: string;
  message: string;
  data?: Record<string, any>;
  isRead: boolean;
  createdAt: string;
  expiresAt?: string;
}

export interface NotificationPreferences {
  userId: string;
  pushEnabled: boolean;
  emailEnabled: boolean;
  types: {
    system: boolean;
    achievements: boolean;
    quests: boolean;
    coins: boolean;
    series: boolean;
    promos: boolean;
  };
}

// In-memory storage (replace with database in production)
const notifications: Map<string, Notification[]> = new Map();
const preferences: Map<string, NotificationPreferences> = new Map();

// Helper functions
function getUserNotifications(userId: string): Notification[] {
  return notifications.get(userId) || [];
}

function saveNotifications(userId: string, userNotifications: Notification[]): void {
  notifications.set(userId, userNotifications);
}

// Default preferences
const defaultPreferences: NotificationPreferences = {
  userId: '',
  pushEnabled: true,
  emailEnabled: true,
  types: {
    system: true,
    achievements: true,
    quests: true,
    coins: true,
    series: true,
    promos: false,
  },
};

// Service functions
export const notificationService = {
  // Get all notifications for user
  async getNotifications(
    userId: string,
    options: { unreadOnly?: boolean; limit?: number; offset?: number } = {}
  ): Promise<{ notifications: Notification[]; total: number; unreadCount: number }> {
    let userNotifications = getUserNotifications(userId);
    
    // Filter unread only
    if (options.unreadOnly) {
      userNotifications = userNotifications.filter(n => !n.isRead);
    }
    
    const total = userNotifications.length;
    const unreadCount = userNotifications.filter(n => !n.isRead).length;
    
    // Pagination
    const offset = options.offset || 0;
    const limit = options.limit || 20;
    const paginatedNotifications = userNotifications
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(offset, offset + limit);
    
    return {
      notifications: paginatedNotifications,
      total,
      unreadCount,
    };
  },

  // Get single notification
  async getNotification(userId: string, notificationId: string): Promise<Notification | null> {
    const userNotifications = getUserNotifications(userId);
    return userNotifications.find(n => n.id === notificationId) || null;
  },

  // Create notification
  async createNotification(
    userId: string,
    notification: Omit<Notification, 'id' | 'userId' | 'isRead' | 'createdAt'>
  ): Promise<Notification> {
    const newNotification: Notification = {
      ...notification,
      id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    
    const userNotifications = getUserNotifications(userId);
    userNotifications.push(newNotification);
    saveNotifications(userId, userNotifications);
    
    return newNotification;
  },

  // Mark as read
  async markAsRead(userId: string, notificationId: string): Promise<Notification | null> {
    const userNotifications = getUserNotifications(userId);
    const notification = userNotifications.find(n => n.id === notificationId);
    
    if (notification) {
      notification.isRead = true;
      saveNotifications(userId, userNotifications);
      return notification;
    }
    
    return null;
  },

  // Mark all as read
  async markAllAsRead(userId: string): Promise<number> {
    const userNotifications = getUserNotifications(userId);
    let count = 0;
    
    userNotifications.forEach(n => {
      if (!n.isRead) {
        n.isRead = true;
        count++;
      }
    });
    
    saveNotifications(userId, userNotifications);
    return count;
  },

  // Delete notification
  async deleteNotification(userId: string, notificationId: string): Promise<boolean> {
    const userNotifications = getUserNotifications(userId);
    const initialLength = userNotifications.length;
    
    const filtered = userNotifications.filter(n => n.id !== notificationId);
    
    if (filtered.length < initialLength) {
      saveNotifications(userId, filtered);
      return true;
    }
    
    return false;
  },

  // Delete all read notifications
  async deleteAllRead(userId: string): Promise<number> {
    const userNotifications = getUserNotifications(userId);
    const initialLength = userNotifications.length;
    
    const filtered = userNotifications.filter(n => !n.isRead);
    const deletedCount = initialLength - filtered.length;
    
    saveNotifications(userId, filtered);
    return deletedCount;
  },

  // Get preferences
  async getPreferences(userId: string): Promise<NotificationPreferences> {
    return preferences.get(userId) || { ...defaultPreferences, userId };
  },

  // Update preferences
  async updatePreferences(
    userId: string,
    updates: Partial<NotificationPreferences>
  ): Promise<NotificationPreferences> {
    const current = preferences.get(userId) || { ...defaultPreferences, userId };
    const updated = { ...current, ...updates };
    preferences.set(userId, updated);
    return updated;
  },

  // Send achievement notification
  async sendAchievementNotification(
    userId: string,
    achievement: { title: string; description: string; icon: string }
  ): Promise<Notification> {
    return this.createNotification(userId, {
      type: 'achievement',
      title: `🏆 ${achievement.title}`,
      message: achievement.description,
      data: { achievement },
    });
  },

  // Send quest notification
  async sendQuestNotification(
    userId: string,
    quest: { title: string; reward: string }
  ): Promise<Notification> {
    return this.createNotification(userId, {
      type: 'quest',
      title: '📋 Quest Complete!',
      message: `You completed "${quest.title}" and earned ${quest.reward}!`,
      data: { quest },
    });
  },

  // Send coins notification
  async sendCoinsNotification(
    userId: string,
    amount: number,
    reason: string
  ): Promise<Notification> {
    return this.createNotification(userId, {
      type: 'coins',
      title: '💰 Coins Earned!',
      message: `You earned ${amount} coins: ${reason}`,
      data: { amount, reason },
    });
  },

  // Send new series notification
  async sendNewSeriesNotification(
    userId: string,
    series: { id: string; title: string; thumbnail: string }
  ): Promise<Notification> {
    return this.createNotification(userId, {
      type: 'series',
      title: '🎬 New Series!',
      message: `"${series.title}" is now available!`,
      data: { seriesId: series.id },
    });
  },

  // Send promo notification
  async sendPromoNotification(
    userId: string,
    promo: { title: string; message: string; code?: string }
  ): Promise<Notification> {
    return this.createNotification(userId, {
      type: 'promo',
      title: `🎁 ${promo.title}`,
      message: promo.message,
      data: { code: promo.code },
    });
  },
};

export default notificationService;