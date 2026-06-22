import { Router } from "express";
import { getSettings, updateSettings } from "./settings.controller";
import { authenticate, authorize } from "../../middleware/auth";

export const settingsRouter = Router();
settingsRouter.get("/",  authenticate, authorize("admin"), getSettings);
settingsRouter.put("/",  authenticate, authorize("admin"), updateSettings);
