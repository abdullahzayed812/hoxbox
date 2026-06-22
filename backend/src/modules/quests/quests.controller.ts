/**
 * HOXBOX - Quest Controller
 * API endpoints for Quest System
 */

import { Request, Response } from 'express';
import { questService } from './quests.service';

// Get all quests
export const getQuests = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'anonymous';
    const { type } = req.query;

    let quests;
    if (type && ['daily', 'story', 'achievement'].includes(type as string)) {
      quests = await questService.getQuestsByType(userId, type as 'daily' | 'story' | 'achievement');
    } else {
      quests = await questService.getQuests(userId);
    }

    res.json({
      success: true,
      data: quests,
    });
  } catch (error) {
    console.error('Error getting quests:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get quests',
    });
  }
};

// Get quest statistics
export const getQuestStats = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'anonymous';
    const stats = await questService.getStats(userId);

    res.json({
      success: true,
      data: stats,
    });
  } catch (error) {
    console.error('Error getting quest stats:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get quest stats',
    });
  }
};

// Update quest progress
export const updateQuestProgress = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'anonymous';
    const { questId, increment } = req.body;

    if (!questId) {
      res.status(400).json({
        success: false,
        error: 'questId is required',
      });
      return;
    }

    const quest = await questService.updateProgress(userId, questId, increment || 1);

    if (!quest) {
      res.status(404).json({
        success: false,
        error: 'Quest not found',
      });
      return;
    }

    res.json({
      success: true,
      data: quest,
    });
  } catch (error) {
    console.error('Error updating quest progress:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update quest progress',
    });
  }
};

// Claim quest reward
export const claimQuestReward = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'anonymous';
    const { questId } = req.params;

    const result = await questService.claimReward(userId, questId);

    if (!result.success) {
      res.status(400).json({
        success: false,
        error: result.error,
      });
      return;
    }

    res.json({
      success: true,
      data: {
        claimed: true,
        reward: result.reward,
      },
    });
  } catch (error) {
    console.error('Error claiming quest reward:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to claim reward',
    });
  }
};

// Event hooks (called from other services)
export const onWatchEpisode = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'anonymous';
    const quests = await questService.onWatchEpisode(userId);

    res.json({
      success: true,
      data: quests,
    });
  } catch (error) {
    console.error('Error on watch episode:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process watch event',
    });
  }
};

export const onLogin = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'anonymous';
    const { streakDays } = req.body;

    const quests = await questService.onLogin(userId, streakDays || 1);

    res.json({
      success: true,
      data: quests,
    });
  } catch (error) {
    console.error('Error on login:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process login event',
    });
  }
};

export const onPurchase = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'anonymous';
    const quests = await questService.onPurchase(userId);

    res.json({
      success: true,
      data: quests,
    });
  } catch (error) {
    console.error('Error on purchase:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process purchase event',
    });
  }
};

export const onCoinsEarned = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'anonymous';
    const { amount } = req.body;

    const quests = await questService.onCoinsEarned(userId, amount || 0);

    res.json({
      success: true,
      data: quests,
    });
  } catch (error) {
    console.error('Error on coins earned:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process coins event',
    });
  }
};

export const resetDailyQuests = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'anonymous';
    await questService.resetDailyQuests(userId);

    res.json({
      success: true,
      message: 'Daily quests reset successfully',
    });
  } catch (error) {
    console.error('Error resetting daily quests:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to reset daily quests',
    });
  }
};

export default {
  getQuests,
  getQuestStats,
  updateQuestProgress,
  claimQuestReward,
  onWatchEpisode,
  onLogin,
  onPurchase,
  onCoinsEarned,
  resetDailyQuests,
};