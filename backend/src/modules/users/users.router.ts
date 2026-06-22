import { Router } from "express";
import { getProfile, updateProfile, deleteAccount, getWatchHistory, updateWorld } from "./users.controller";
import { authenticate } from "../../middleware/auth";

export const usersRouter = Router();

usersRouter.use(authenticate);
usersRouter.get   ("/me",            getProfile);
usersRouter.patch ("/me",            updateProfile);
usersRouter.delete("/me",            deleteAccount);
usersRouter.get   ("/me/history",    getWatchHistory);
usersRouter.patch ("/me/world",      updateWorld);
