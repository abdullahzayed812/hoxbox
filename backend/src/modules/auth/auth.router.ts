import { Router } from "express";
import { register, login, logout, refreshToken, forgotPassword, resetPassword, verifyEmail } from "./auth.controller";
import { authRateLimiter } from "../../middleware/rateLimiter";
import { authenticate }    from "../../middleware/auth";
import { validate }        from "../../middleware/validate";
import { registerSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema } from "./auth.schema";

export const authRouter = Router();

authRouter.post("/register",       authRateLimiter, validate(registerSchema),       register);
authRouter.post("/login",          authRateLimiter, validate(loginSchema),          login);
authRouter.post("/logout",         authenticate,                                    logout);
authRouter.post("/refresh",        authRateLimiter,                                 refreshToken);
authRouter.post("/forgot-password",authRateLimiter, validate(forgotPasswordSchema), forgotPassword);
authRouter.post("/reset-password", authRateLimiter, validate(resetPasswordSchema),  resetPassword);
authRouter.get ("/verify-email",                                                    verifyEmail);
