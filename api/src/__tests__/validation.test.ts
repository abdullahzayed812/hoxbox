import { describe, it, expect } from "vitest";
import { validateEmail, validatePassword } from "../validation";

describe("Validation", () => {
  describe("validateEmail", () => {
    it("should accept valid email", () => {
      expect(validateEmail("test@example.com")).toBe(true);
      expect(validateEmail("user.name@domain.co.uk")).toBe(true);
    });

    it("should reject invalid email", () => {
      expect(validateEmail("invalid")).toBe(false);
      expect(validateEmail("test@")).toBe(false);
      expect(validateEmail("@domain.com")).toBe(false);
    });
  });

  describe("validatePassword", () => {
    it("should accept strong password", () => {
      expect(validatePassword("Password123!")).toBe(true);
    });

    it("should reject short password", () => {
      expect(validatePassword("abc")).toBe(false);
    });
  });
});
