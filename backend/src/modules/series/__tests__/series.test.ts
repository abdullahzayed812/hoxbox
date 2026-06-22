import { describe, it, expect } from "vitest";
import { SeriesService } from "../series.service";

describe("SeriesService", () => {
  let seriesService: SeriesService;

  beforeEach(() => {
    seriesService = new SeriesService();
  });

  describe("getTrending", () => {
    it("should return trending series", async () => {
      const trending = await seriesService.getTrending();
      expect(Array.isArray(trending)).toBe(true);
    });
  });

  describe("getSeriesById", () => {
    it("should return series details", async () => {
      const series = await seriesService.getSeriesById("1");
      expect(series).toBeDefined();
      expect(series).toHaveProperty("id");
      expect(series).toHaveProperty("title");
    });

    it("should throw error for non-existent series", async () => {
      await expect(seriesService.getSeriesById("non-existent")).rejects.toThrow();
    });
  });
});
