import { Request, Response } from "express";
import { UsersService } from "./users.service";

const usersService = new UsersService();

export async function getProfile(req: Request, res: Response): Promise<void> {
  const user = await usersService.findById(req.user!.userId);
  res.json({ success: true, data: user });
}

export async function updateProfile(req: Request, res: Response): Promise<void> {
  const user = await usersService.update(req.user!.userId, req.body);
  res.json({ success: true, data: user });
}

export async function deleteAccount(req: Request, res: Response): Promise<void> {
  await usersService.softDelete(req.user!.userId);
  res.json({ success: true, message: "Account deleted" });
}

export async function getWatchHistory(req: Request, res: Response): Promise<void> {
  const history = await usersService.getWatchHistory(req.user!.userId);
  res.json({ success: true, data: history });
}

export async function updateWorld(req: Request, res: Response): Promise<void> {
  const user = await usersService.updateWorld(req.user!.userId, req.body.world);
  res.json({ success: true, data: user });
}
