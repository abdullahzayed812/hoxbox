import { Router } from "express";
import { getSeries, getSeriesById, createSeries, updateSeries, deleteSeries, likeSeries, searchSeries } from "./series.controller";
import { authenticate, authorize, optionalAuth } from "../../middleware/auth";

export const seriesRouter = Router();

seriesRouter.get  ("/",       optionalAuth, getSeries);
seriesRouter.get  ("/search", optionalAuth, searchSeries);
seriesRouter.get  ("/:id",    optionalAuth, getSeriesById);
seriesRouter.post ("/",       authenticate, authorize("admin","moderator"), createSeries);
seriesRouter.patch("/:id",    authenticate, authorize("admin","moderator"), updateSeries);
seriesRouter.delete("/:id",   authenticate, authorize("admin"),             deleteSeries);
seriesRouter.post ("/:id/like",authenticate,                                likeSeries);
