import { describe, it, expect, vi } from "vitest";
import { AuthService } from "../auth.service";
import { JwtService } from "@nestjs/jwt";

describe("AuthService", () => {
  let authService: AuthService;
  let jwtService: JwtService;

  beforeEach(() => {
    jwtService = {
      sign: vi.fn().mockReturnValue("test-token"),
      verify: vi.fn().mockReturnValue({ userId: "1" }),
    } as any;

    authService = new AuthService(jwtService);
  });

  describe("validateUser", () => {
    it("should return user for valid credentials", async () => {
      const user = await authService.validateUser("test@example.com", "password123");
      expect(user).toBeDefined();
    });

    it("should return null for invalid credentials", async () => {
      const user = await authService.validateUser("test@example.com", "wrong");
      expect(user).toBeNull();
    });
  });

  describe("generateToken", () => {
    it("should generate a valid JWT token", () => {
      const token = authService.generateToken({ id: "1", email: "test@example.com" });
      expect(token).toBe("test-token");
      expect(jwtService.sign).toHaveBeenCalled();
    });
  });
});
