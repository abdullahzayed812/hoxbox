import { describe, it, expect, beforeEach } from "vitest";
import { CoinsService } from "../coins.service";

describe("CoinsService", () => {
  let coinsService: CoinsService;

  beforeEach(() => {
    coinsService = new CoinsService();
  });

  describe("getBalance", () => {
    it("should return user coin balance", async () => {
      const balance = await coinsService.getBalance("user-1");
      expect(typeof balance).toBe("number");
      expect(balance).toBeGreaterThanOrEqual(0);
    });
  });

  describe("earnCoins", () => {
    it("should earn coins for watching", async () => {
      const result = await coinsService.earnCoins("user-1", "episode-1", 120); // 2 minutes
      expect(result.coinsEarned).toBe(20); // 10 coins per minute
      expect(result.newBalance).toBeGreaterThan(0);
    });

    it("should calculate correct coins for partial minutes", async () => {
      const result = await coinsService.earnCoins("user-1", "episode-1", 30); // 30 seconds
      expect(result.coinsEarned).toBe(0); // Less than 1 minute
    });
  });

  describe("dailyBonus", () => {
    it("should award 50 coins for daily bonus", async () => {
      const result = await coinsService.claimDailyBonus("user-1");
      expect(result.coinsEarned).toBe(50);
    });

    it("should not allow multiple claims same day", async () => {
      await coinsService.claimDailyBonus("user-1");
      await expect(coinsService.claimDailyBonus("user-1")).rejects.toThrow("Already claimed today");
    });
  });

  describe("spendCoins", () => {
    it("should deduct coins for purchase", async () => {
      const result = await coinsService.spendCoins("user-1", "item-1", 100);
      expect(result.success).toBe(true);
    });

    it("should reject if insufficient balance", async () => {
      await expect(coinsService.spendCoins("user-1", "item-1", 999999)).rejects.toThrow("Insufficient coins");
    });
  });
});
