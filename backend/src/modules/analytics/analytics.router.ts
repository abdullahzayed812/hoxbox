import { Router } from "express";
import { getDashboardStats, getContentStats, getUserStats } from "./analytics.controller";
import { authenticate, authorize } from "../../middleware/auth";

export const analyticsRouter = Router();
analyticsRouter.use(authenticate, authorize("admin","moderator"));
analyticsRouter.get("/dashboard", getDashboardStats);
analyticsRouter.get("/content",   getContentStats);
analyticsRouter.get("/users",     getUserStats);
