import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import { app } from "../src/app";

describe("Auth API", () => {
  describe("POST /v1/auth/register", () => {
    it("should validate required fields", async () => {
      const response = await request(app)
        .post("/v1/auth/register")
        .send({});

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it("should validate email format", async () => {
      const response = await request(app)
        .post("/v1/auth/register")
        .send({
          email: "invalid-email",
          username: "testuser",
          password: "password123",
        });

      expect(response.status).toBe(400);
    });

    it("should validate password length", async () => {
      const response = await request(app)
        .post("/v1/auth/register")
        .send({
          email: "test@example.com",
          username: "testuser",
          password: "short",
        });

      expect(response.status).toBe(400);
    });

    it("should create user with valid data", async () => {
      const uniqueEmail = `test${Date.now()}@example.com`;
      const response = await request(app)
        .post("/v1/auth/register")
        .send({
          email: uniqueEmail,
          username: `user${Date.now()}`,
          password: "password123",
          world: "classic",
        });

      // May return 201 or 409 if user exists
      expect([201, 409]).toContain(response.status);
    });
  });

  describe("POST /v1/auth/login", () => {
    it("should require email and password", async () => {
      const response = await request(app)
        .post("/v1/auth/login")
        .send({});

      expect(response.status).toBe(400);
    });

    it("should reject invalid credentials", async () => {
      const response = await request(app)
        .post("/v1/auth/login")
        .send({
          email: "nonexistent@example.com",
          password: "wrongpassword",
        });

      expect(response.status).toBe(401);
    });
  });
});

describe("Series API", () => {
  describe("GET /v1/series", () => {
    it("should return series list", async () => {
      const response = await request(app)
        .get("/v1/series")
        .query({ limit: 10 });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it("should filter by world", async () => {
      const response = await request(app)
        .get("/v1/series")
        .query({ world: "classic" });

      expect(response.status).toBe(200);
    });

    it("should support pagination", async () => {
      const response = await request(app)
        .get("/v1/series")
        .query({ page: 1, limit: 5 });

      expect(response.status).toBe(200);
      expect(response.body.pagination).toBeDefined();
    });
  });
});

describe("Coins API", () => {
  describe("GET /v1/coins/balance", () => {
    it("should require authentication", async () => {
      const response = await request(app).get("/v1/coins/balance");

      expect(response.status).toBe(401);
    });
  });
});