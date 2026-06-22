import { describe, it, expect, beforeAll } from "vitest";
import { app } from "../app";
import request from "supertest";

describe("Auth API", () => {
  beforeAll(async () => {
    // Setup test database
  });

  describe("POST /v1/auth/register", () => {
    it("should register a new user", async () => {
      const res = await request(app)
        .post("/v1/auth/register")
        .send({
          name: "Test User",
          email: "test@example.com",
          password: "password123",
        });

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty("token");
      expect(res.body.user).toHaveProperty("name", "Test User");
    });

    it("should reject duplicate email", async () => {
      await request(app)
        .post("/v1/auth/register")
        .send({
          name: "Test",
          email: "duplicate@example.com",
          password: "password123",
        });

      const res = await request(app)
        .post("/v1/auth/register")
        .send({
          name: "Test2",
          email: "duplicate@example.com",
          password: "password123",
        });

      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty("error");
    });
  });

  describe("POST /v1/auth/login", () => {
    it("should login with valid credentials", async () => {
      await request(app)
        .post("/v1/auth/register")
        .send({
          name: "Login Test",
          email: "login@example.com",
          password: "password123",
        });

      const res = await request(app)
        .post("/v1/auth/login")
        .send({
          email: "login@example.com",
          password: "password123",
        });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("token");
    });

    it("should reject invalid password", async () => {
      const res = await request(app)
        .post("/v1/auth/login")
        .send({
          email: "login@example.com",
          password: "wrongpassword",
        });

      expect(res.status).toBe(401);
    });
  });
});
