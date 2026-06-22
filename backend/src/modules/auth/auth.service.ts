import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { eq } from "drizzle-orm";
import { getDb } from "../../infrastructure/database/connection";
import { users } from "../../infrastructure/database/schema";
import { config } from "../../config/env";
import { AppError, NotFoundError, UnauthorizedError } from "../../middleware/errorHandler";
import type { RegisterInput, LoginInput } from "./auth.schema";

export class AuthService {
  private generateTokens(payload: { userId: string; email: string; role: string; world: string }) {
    const accessToken = jwt.sign(payload, config.jwt.secret, { expiresIn: config.jwt.expiresIn as string });
    const refreshToken = jwt.sign({ userId: payload.userId }, config.jwt.refreshSecret, { expiresIn: config.jwt.refreshExpiresIn as string });
    return { accessToken, refreshToken };
  }

  async register(input: RegisterInput) {
    const db = getDb();
    const existing = await db.select().from(users).where(eq(users.email, input.email)).limit(1);
    if (existing.length) throw new AppError(409, "Email already registered", "EMAIL_EXISTS");

    const passwordHash = await bcrypt.hash(input.password, config.bcrypt.rounds);
    const [user] = await db.insert(users).values({
      email: input.email, username: input.username,
      passwordHash, world: input.world, coins: 100,
    }).returning();

    const tokens = this.generateTokens({ userId: user.id, email: user.email, role: user.role, world: user.world });
    return { user: { id: user.id, email: user.email, username: user.username, world: user.world, coins: user.coins }, ...tokens };
  }

  async login(input: LoginInput) {
    const db = getDb();
    const [user] = await db.select().from(users).where(eq(users.email, input.email)).limit(1);
    if (!user) throw new UnauthorizedError("Invalid credentials");

    const valid = await bcrypt.compare(input.password, user.passwordHash);
    if (!valid) throw new UnauthorizedError("Invalid credentials");

    if (user.status === "suspended") throw new AppError(403, "Account suspended", "ACCOUNT_SUSPENDED");

    await db.update(users).set({ lastLoginAt: new Date() }).where(eq(users.id, user.id));
    const tokens = this.generateTokens({ userId: user.id, email: user.email, role: user.role, world: user.world });
    return { user: { id: user.id, email: user.email, username: user.username, world: user.world, coins: user.coins, role: user.role }, ...tokens };
  }

  async logout(_userId: string): Promise<void> {
    // Invalidate tokens via Redis blacklist in production
  }

  async refreshToken(token: string) {
    try {
      const payload = jwt.verify(token, config.jwt.refreshSecret) as { userId: string };
      const db = getDb();
      const [user] = await db.select().from(users).where(eq(users.id, payload.userId)).limit(1);
      if (!user) throw new UnauthorizedError();
      return this.generateTokens({ userId: user.id, email: user.email, role: user.role, world: user.world });
    } catch {
      throw new UnauthorizedError("Invalid refresh token");
    }
  }

  async forgotPassword(_email: string): Promise<void> {
    // Send email with reset token (implement with nodemailer)
  }

  async resetPassword(_token: string, _password: string): Promise<void> {
    // Verify token and update password
  }

  async verifyEmail(_token: string): Promise<void> {
    // Verify email token and set isVerified = true
  }
}
