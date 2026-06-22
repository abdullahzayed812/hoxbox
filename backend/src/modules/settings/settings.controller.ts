import { Request, Response } from "express";

const defaults = {
  dailyRewardEnabled: true,
  adsEnabled: true,
  maintenanceMode: false,
  coinRewardPerEpisode: 100,
  coinRewardPerAd: 100,
  maxDailyAds: 10,
  featuredWorld: "classic",
};

let settings = { ...defaults };

export function getSettings(_req: Request, res: Response): void {
  res.json({ success: true, data: settings });
}

export function updateSettings(req: Request, res: Response): void {
  settings = { ...settings, ...req.body };
  res.json({ success: true, data: settings });
}
