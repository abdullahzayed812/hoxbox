import { Request, Response } from "express";
import { AuthService } from "./auth.service";
import type { RegisterInput, LoginInput } from "./auth.schema";

const authService = new AuthService();

export async function register(req: Request<{},{},RegisterInput>, res: Response): Promise<void> {
  const result = await authService.register(req.body);
  res.status(201).json({ success: true, data: result });
}

export async function login(req: Request<{},{},LoginInput>, res: Response): Promise<void> {
  const result = await authService.login(req.body);
  res.json({ success: true, data: result });
}

export async function logout(req: Request, res: Response): Promise<void> {
  await authService.logout(req.user!.userId);
  res.json({ success: true, message: "Logged out successfully" });
}

export async function refreshToken(req: Request, res: Response): Promise<void> {
  const { refreshToken } = req.body as { refreshToken: string };
  const result = await authService.refreshToken(refreshToken);
  res.json({ success: true, data: result });
}

export async function forgotPassword(req: Request, res: Response): Promise<void> {
  await authService.forgotPassword(req.body.email);
  res.json({ success: true, message: "If that email exists, a reset link was sent." });
}

export async function resetPassword(req: Request, res: Response): Promise<void> {
  await authService.resetPassword(req.body.token, req.body.password);
  res.json({ success: true, message: "Password reset successfully" });
}

export async function verifyEmail(req: Request, res: Response): Promise<void> {
  await authService.verifyEmail(req.query["token"] as string);
  res.json({ success: true, message: "Email verified" });
}
