import { Router, Request, Response } from "express";
import { authenticate, requireRole } from "../../middleware/auth";
import { z } from "zod";
import { validate } from "../../middleware/validate";
import { AppError } from "../../middleware/errorHandler";
import { getDb } from "../../infrastructure/database/connection";
import { users, auditLogs } from "../../infrastructure/database/schema";
import { eq, desc, sql, and } from "drizzle-orm";

const router = Router();

// Validation schemas
const createUserSchema = z.object({
  email: z.string().email(),
  username: z.string().min(3).max(30),
  role: z.enum(["user", "admin", "moderator"]).default("user"),
});

const updateUserSchema = z.object({
  role: z.enum(["user", "admin", "moderator"]).optional(),
  status: z.enum(["active", "inactive", "suspended"]).optional(),
  world: z.enum(["classic", "boy", "girl", "femboy"]).optional(),
  coins: z.number().int().min(0).optional(),
  level: z.number().int().min(1).optional(),
});

// Get all users (admin only)
router.get(
  "/users",
  authenticate,
  requireRole(["admin"]),
  async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const role = req.query.role as string;
      const status = req.query.status as string;

      const db = getDb();
      let conditions: any[] = [];

      if (role) conditions.push(eq(users.role, role as any));
      if (status) conditions.push(eq(users.status, status as any));

      const offset = (page - 1) * limit;

      const result = await db
        .select({
          id: users.id,
          email: users.email,
          username: users.username,
          role: users.role,
          status: users.status,
          world: users.world,
          coins: users.coins,
          level: users.level,
          isVerified: users.isVerified,
          createdAt: users.createdAt,
          lastLoginAt: users.lastLoginAt,
        })
        .from(users)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .orderBy(desc(users.createdAt))
        .limit(limit)
        .offset(offset);

      const [countResult] = await db
        .select({ count: sql<number>`count(*)` })
        .from(users)
        .where(conditions.length > 0 ? and(...conditions) : undefined);

      res.json({
        success: true,
        data: result,
        pagination: {
          page,
          limit,
          total: countResult?.count || 0,
          pages: Math.ceil((countResult?.count || 0) / limit),
        },
      });
    } catch (error) {
      throw new AppError(500, "Failed to fetch users", "FETCH_ERROR");
    }
  }
);

// Get user by ID (admin only)
router.get(
  "/users/:id",
  authenticate,
  requireRole(["admin"]),
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const db = getDb();

      const [user] = await db
        .select({
          id: users.id,
          email: users.email,
          username: users.username,
          role: users.role,
          status: users.status,
          world: users.world,
          coins: users.coins,
          level: users.level,
          xp: users.xp,
          avatar: users.avatar,
          bio: users.bio,
          isVerified: users.isVerified,
          createdAt: users.createdAt,
          lastLoginAt: users.lastLoginAt,
        })
        .from(users)
        .where(eq(users.id, id))
        .limit(1);

      if (!user) {
        throw new AppError(404, "User not found", "USER_NOT_FOUND");
      }

      res.json({ success: true, data: user });
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError(500, "Failed to fetch user", "FETCH_ERROR");
    }
  }
);

// Create user (admin only)
router.post(
  "/users",
  authenticate,
  requireRole(["admin"]),
  validate(createUserSchema, "body"),
  async (req: Request, res: Response) => {
    try {
      const { email, username, role } = req.body;
      const db = getDb();

      // Check if email already exists
      const [existingEmail] = await db
        .select()
        .from(users)
        .where(eq(users.email, email))
        .limit(1);

      if (existingEmail) {
        throw new AppError(409, "Email already registered", "EMAIL_EXISTS");
      }

      // Create user (without password - admin creates without it)
      const [user] = await db
        .insert(users)
        .values({
          email,
          username,
          role,
          passwordHash: "$2a$10$placeholder",
        })
        .returning();

      // Log action
      await db.insert(auditLogs).values({
        userId: req.user!.userId,
        action: "create_user",
        resource: "users",
        resourceId: user.id,
        newValue: { email, username, role },
        ipAddress: req.ip,
        userAgent: req.headers["user-agent"],
      });

      res.status(201).json({ success: true, data: { id: user.id, email, username, role } });
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError(500, "Failed to create user", "CREATE_ERROR");
    }
  }
);

// Update user (admin only)
router.patch(
  "/users/:id",
  authenticate,
  requireRole(["admin"]),
  validate(updateUserSchema, "body"),
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const db = getDb();

      // Get current user data for audit
      const [currentUser] = await db
        .select()
        .from(users)
        .where(eq(users.id, id))
        .limit(1);

      if (!currentUser) {
        throw new AppError(404, "User not found", "USER_NOT_FOUND");
      }

      // Update user
      const [updated] = await db
        .update(users)
        .set({ ...updates, updatedAt: new Date() })
        .where(eq(users.id, id))
        .returning();

      // Log action
      await db.insert(auditLogs).values({
        userId: req.user!.userId,
        action: "update_user",
        resource: "users",
        resourceId: id,
        oldValue: currentUser,
        newValue: updates,
        ipAddress: req.ip,
        userAgent: req.headers["user-agent"],
      });

      res.json({ success: true, data: updated });
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError(500, "Failed to update user", "UPDATE_ERROR");
    }
  }
);

// Delete user (soft delete - admin only)
router.delete(
  "/users/:id",
  authenticate,
  requireRole(["admin"]),
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const db = getDb();

      if (id === req.user!.userId) {
        throw new AppError(400, "Cannot delete your own account", "SELF_DELETE");
      }

      await db
        .update(users)
        .set({ status: "deleted", updatedAt: new Date() })
        .where(eq(users.id, id));

      await db.insert(auditLogs).values({
        userId: req.user!.userId,
        action: "delete_user",
        resource: "users",
        resourceId: id,
        oldValue: { status: "deleted" },
        ipAddress: req.ip,
        userAgent: req.headers["user-agent"],
      });

      res.json({ success: true, data: { id } });
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError(500, "Failed to delete user", "DELETE_ERROR");
    }
  }
);

// Get audit logs
router.get(
  "/audit-logs",
  authenticate,
  requireRole(["admin"]),
  async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 50;
      const userId = req.query.userId as string;

      const db = getDb();
      const offset = (page - 1) * limit;

      let conditions: any[] = [];
      if (userId) conditions.push(eq(auditLogs.userId, userId));

      const result = await db
        .select()
        .from(auditLogs)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .orderBy(desc(auditLogs.createdAt))
        .limit(limit)
        .offset(offset);

      const [countResult] = await db
        .select({ count: sql<number>`count(*)` })
        .from(auditLogs)
        .where(conditions.length > 0 ? and(...conditions) : undefined);

      res.json({
        success: true,
        data: result,
        pagination: {
          page,
          limit,
          total: countResult?.count || 0,
          pages: Math.ceil((countResult?.count || 0) / limit),
        },
      });
    } catch (error) {
      throw new AppError(500, "Failed to fetch audit logs", "FETCH_ERROR");
    }
  }
);

export const adminRouter = router;