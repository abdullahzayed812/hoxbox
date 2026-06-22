/**
 * HOXBOX - ENTERTAINMENT COINS SYSTEM
 * FREE coins earned from watching - ENTERTAINMENT ONLY
 * NO WALLET • NO PAYMENT • NO RECHARGE
 */

import { Router } from 'express';

export const coinsRouter = Router();

// Get entertainment coins balance
coinsRouter.get('/balance', (req, res) => {
  res.json({
    success: true,
    entertainmentCoins: req.user?.entertainmentCoins ?? 0,
    source: 'watching_for_fun',
  });
});

// Earn FREE coins by watching (entertainment)
coinsRouter.post('/earn', (req, res) => {
  const { episodeId, watchedSeconds } = req.body;
  const coinsEarned = Math.floor(watchedSeconds / 60) * 10; // 10 coins per minute
  
  res.json({
    success: true,
    coinsEarned,
    newBalance: req.user?.entertainmentCoins + coinsEarned,
    message: 'Free coins earned from watching!',
  });
});

// Daily bonus
coinsRouter.post('/daily-bonus', (req, res) => {
  res.json({
    success: true,
    coinsEarned: 50,
    newBalance: req.user?.entertainmentCoins + 50,
    message: 'Daily bonus claimed!',
  });
});

// Spend coins in store (entertainment gifts only)
coinsRouter.post('/spend', (req, res) => {
  const { itemId, cost } = req.body;
  
  if (req.user?.entertainmentCoins < cost) {
    return res.status(400).json({
      success: false,
      error: 'Not enough coins',
    });
  }
  
  res.json({
    success: true,
    newBalance: req.user.entertainmentCoins - cost,
    itemPurchased: itemId,
  });
});

// ENTERTAINMENT ONLY - NO WALLET, NO PAYMENTS!
