import { Request, Response } from "express";
import { SeriesService } from "./series.service";

const seriesService = new SeriesService();

export async function getSeries(req: Request, res: Response): Promise<void> {
  const { world, genre, page = "1", limit = "20" } = req.query as Record<string,string>;
  const result = await seriesService.findAll({ world, genre, page: +page, limit: +limit });
  res.json({ success: true, ...result });
}

export async function searchSeries(req: Request, res: Response): Promise<void> {
  const { q = "" } = req.query as { q: string };
  const result = await seriesService.search(q);
  res.json({ success: true, data: result });
}

export async function getSeriesById(req: Request, res: Response): Promise<void> {
  const s = await seriesService.findById(req.params["id"]!);
  res.json({ success: true, data: s });
}

export async function createSeries(req: Request, res: Response): Promise<void> {
  const s = await seriesService.create(req.body);
  res.status(201).json({ success: true, data: s });
}

export async function updateSeries(req: Request, res: Response): Promise<void> {
  const s = await seriesService.update(req.params["id"]!, req.body);
  res.json({ success: true, data: s });
}

export async function deleteSeries(req: Request, res: Response): Promise<void> {
  await seriesService.delete(req.params["id"]!);
  res.json({ success: true, message: "Series deleted" });
}

export async function likeSeries(req: Request, res: Response): Promise<void> {
  const result = await seriesService.like(req.params["id"]!, req.user!.userId);
  res.json({ success: true, data: result });
}
