import { Request, Response } from "express";
import { EpisodesService } from "./episodes.service";

const episodesService = new EpisodesService();

export async function getEpisodes(req: Request, res: Response): Promise<void> {
  const episodes = await episodesService.findBySeriesId(req.params["seriesId"]!);
  res.json({ success: true, data: episodes });
}

export async function getEpisodeById(req: Request, res: Response): Promise<void> {
  const episode = await episodesService.findByNumber(req.params["seriesId"]!, +req.params["number"]!);
  res.json({ success: true, data: episode });
}

export async function unlockEpisode(req: Request, res: Response): Promise<void> {
  const result = await episodesService.unlock(req.params["id"]!, req.user!.userId, req.body.method);
  res.json({ success: true, data: result });
}

export async function recordWatch(req: Request, res: Response): Promise<void> {
  const result = await episodesService.recordWatch(req.params["id"]!, req.user!.userId, req.body.progress);
  res.json({ success: true, data: result });
}
