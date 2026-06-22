import { Router } from "express";
import { authRouter }          from "./auth/auth.router";
import { usersRouter }         from "./users/users.router";
import { seriesRouter }        from "./series/series.router";
import { episodesRouter }       from "./episodes/episodes.router";
import { analyticsRouter }     from "./analytics/analytics.router";
import { settingsRouter }       from "./settings/settings.router";
import { coinsRouter }          from "./coins/coins.router";
import { notificationsRouter }  from "./notifications/notifications.router";
import { adminRouter }          from "./admin/admin.router";
import { cdnRouter }            from "./cdn/cdn.router";
import { searchRouter }         from "./search/search.router";
import { streamingRouter }     from "./streaming/streaming.router";
import { questsRouter }         from "./quests/quests.router";

export const apiRouter = Router();

apiRouter.use("/v1/auth",         authRouter);
apiRouter.use("/v1/users",       usersRouter);
apiRouter.use("/v1/series",      seriesRouter);
apiRouter.use("/v1/episodes",    episodesRouter);
apiRouter.use("/v1/coins",       coinsRouter);
apiRouter.use("/v1/analytics",   analyticsRouter);
apiRouter.use("/v1/settings",    settingsRouter);
apiRouter.use("/v1/notifications",notificationsRouter);
apiRouter.use("/v1/admin",        adminRouter);
apiRouter.use("/v1/cdn",         cdnRouter);
apiRouter.use("/v1/search",      searchRouter);
apiRouter.use("/v1/streaming",   streamingRouter);
apiRouter.use("/v1/quests",      questsRouter);

// ENTERTAINMENT COINS ONLY - NO WALLET, NO PAYMENTS!
