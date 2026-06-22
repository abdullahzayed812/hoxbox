import { Router } from "express";
import { getEpisodes, getEpisodeById, unlockEpisode, recordWatch } from "./episodes.controller";
import { authenticate, optionalAuth } from "../../middleware/auth";

export const episodesRouter = Router();

episodesRouter.get ("/:seriesId",          optionalAuth, getEpisodes);
episodesRouter.get ("/:seriesId/:number",   optionalAuth, getEpisodeById);
episodesRouter.post("/:id/unlock",          authenticate, unlockEpisode);
episodesRouter.post("/:id/watch",           authenticate, recordWatch);
