/**
 * API Mock Handlers
 * Simulates API responses for development and testing
 */

import { rest } from 'msw';

export const handlers = [
  // Auth
  rest.post('/v1/auth/register', (req, res, ctx) => {
    const { name, email, password } = req.body as any;
    return res(
      ctx.status(201),
      ctx.json({
        token: 'mock-jwt-token-' + Date.now(),
        user: {
          id: 'user-' + Date.now(),
          name,
          email,
          coins: 100,
          world: 'classic',
        },
      })
    );
  }),

  rest.post('/v1/auth/login', (req, res, ctx) => {
    const { email, password } = req.body as any;
    if (password === 'wrong') {
      return res(ctx.status(401), ctx.json({ error: 'Invalid credentials' }));
    }
    return res(
      ctx.status(200),
      ctx.json({
        token: 'mock-jwt-token-' + Date.now(),
        user: {
          id: 'user-1',
          name: 'Demo User',
          email,
          coins: 500,
          world: 'classic',
        },
      })
    );
  }),

  // Series
  rest.get('/v1/series/trending', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json([
        {
          id: '1',
          title: 'Demon Slayer',
          description: 'Tanjiro Kamado becomes a demon slayer',
          thumbnail: 'https://via.placeholder.com/300x400',
          banner: 'https://via.placeholder.com/800x400',
          year: 2019,
          rating: 8.7,
          episodes: 26,
          duration: 24,
          genre: ['Action', 'Fantasy'],
          world: 'boy',
          isTrending: true,
          isPopular: true,
        },
        {
          id: '2',
          title: 'Your Lie in April',
          description: 'A pianist meets a violinist',
          thumbnail: 'https://via.placeholder.com/300x400',
          banner: 'https://via.placeholder.com/800x400',
          year: 2014,
          rating: 8.6,
          episodes: 22,
          duration: 22,
          genre: ['Drama', 'Music'],
          world: 'girl',
          isTrending: true,
          isPopular: false,
        },
      ])
    );
  }),

  rest.get('/v1/series/popular', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json([
        {
          id: '3',
          title: 'One Piece',
          description: 'Monkey D. Luffy becomes the King of Pirates',
          thumbnail: 'https://via.placeholder.com/300x400',
          banner: 'https://via.placeholder.com/800x400',
          year: 1999,
          rating: 8.9,
          episodes: 1000,
          duration: 24,
          genre: ['Action', 'Adventure'],
          world: 'boy',
          isTrending: false,
          isPopular: true,
        },
      ])
    );
  }),

  rest.get('/v1/series/:id', (req, res, ctx) => {
    const { id } = req.params;
    return res(
      ctx.status(200),
      ctx.json({
        id,
        title: 'Mock Series ' + id,
        description: 'This is a mock series for development',
        thumbnail: 'https://via.placeholder.com/300x400',
        banner: 'https://via.placeholder.com/800x400',
        year: 2024,
        rating: 8.5,
        episodes: 12,
        duration: 24,
        genre: ['Action'],
        world: 'classic',
        isTrending: true,
        isPopular: true,
      })
    );
  }),

  rest.get('/v1/series/:id/episodes', (req, res, ctx) => {
    const { id } = req.params;
    const episodes = Array.from({ length: 12 }, (_, i) => ({
      id: `${id}-ep-${i + 1}`,
      seriesId: id,
      number: i + 1,
      title: `Episode ${i + 1}`,
      thumbnail: 'https://via.placeholder.com/300x200',
      duration: 24 * 60,
    }));
    return res(ctx.status(200), ctx.json(episodes));
  }),

  // Coins
  rest.get('/v1/coins/balance', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(500));
  }),

  rest.post('/v1/coins/earn', (req, res, ctx) => {
    const { watchedSeconds } = req.body as any;
    const coinsEarned = Math.floor(watchedSeconds / 60) * 10;
    return res(
      ctx.status(200),
      ctx.json({
        success: true,
        coinsEarned,
        newBalance: 500 + coinsEarned,
        message: 'Coins earned from watching!',
      })
    );
  }),

  rest.post('/v1/coins/daily-bonus', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({
        success: true,
        coinsEarned: 50,
        newBalance: 550,
        message: 'Daily bonus claimed!',
      })
    );
  }),

  rest.post('/v1/coins/spend', (req, res, ctx) => {
    const { itemId, cost } = req.body as any;
    return res(
      ctx.status(200),
      ctx.json({
        success: true,
        newBalance: 500 - cost,
        itemPurchased: itemId,
      })
    );
  }),

  // Search
  rest.get('/v1/search', (req, res, ctx) => {
    const { q } = req.query;
    return res(
      ctx.status(200),
      ctx.json([
        {
          id: 'search-1',
          title: `Result for "${q}"`,
          thumbnail: 'https://via.placeholder.com/100x100',
          episodes: 24,
        },
      ])
    );
  }),
];
