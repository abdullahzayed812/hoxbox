import { Request, Response } from "express";
import { AnalyticsService } from "./analytics.service";

const analyticsService = new AnalyticsService();

export async function getDashboardStats(_req: Request, res: Response): Promise<void> {
  const stats = await analyticsService.getDashboardStats();
  res.json({ success: true, data: stats });
}

export async function getContentStats(_req: Request, res: Response): Promise<void> {
  const stats = await analyticsService.getContentStats();
  res.json({ success: true, data: stats });
}

export async function getUserStats(_req: Request, res: Response): Promise<void> {
  const stats = await analyticsService.getUserStats();
  res.json({ success: true, data: stats });
}
