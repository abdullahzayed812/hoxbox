/**
 * HOXBOX - Quest Router
 * API routes for Quest System
 */

import { Router } from 'express';
import { 
  getQuests, 
  getQuestStats, 
  updateQuestProgress, 
  claimQuestReward,
  onWatchEpisode,
  onLogin,
  onPurchase,
  onCoinsEarned,
  resetDailyQuests
} from './quests.controller';
import { authenticate } from '../../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get quests
router.get('/', getQuests);

// Get quest stats
router.get('/stats', getQuestStats);

// Update quest progress
router.post('/progress', updateQuestProgress);

// Claim reward
router.post('/:questId/claim', claimQuestReward);

// Event hooks
router.post('/events/watch', onWatchEpisode);
router.post('/events/login', onLogin);
router.post('/events/purchase', onPurchase);
router.post('/events/coins', onCoinsEarned);

// Reset daily quests (usually called by cron job)
router.post('/reset-daily', resetDailyQuests);

export const questsRouter = router;