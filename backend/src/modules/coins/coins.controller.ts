import { Request, Response } from "express";
import { CoinsService } from "./coins.service";

const coinsService = new CoinsService();

export async function getBalance(req: Request, res: Response): Promise<void> {
  const balance = await coinsService.getBalance(req.user!.userId);
  res.json({ success: true, data: balance });
}

export async function claimDailyReward(req: Request, res: Response): Promise<void> {
  const result = await coinsService.claimDailyReward(req.user!.userId);
  res.json({ success: true, data: result });
}

export async function getTransactions(req: Request, res: Response): Promise<void> {
  const txns = await coinsService.getTransactions(req.user!.userId);
  res.json({ success: true, data: txns });
}
