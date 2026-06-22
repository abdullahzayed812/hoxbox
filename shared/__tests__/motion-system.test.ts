import { describe, it, expect } from "vitest";
import { MotionCore, MotionPresets } from "../motion";

describe("MotionCore", () => {
  it("should have spring preset", () => {
    expect(MotionPresets.spring).toBeDefined();
    expect(MotionPresets.spring.stiffness).toBeGreaterThan(0);
  });

  it("should have ease preset", () => {
    expect(MotionPresets.ease).toBeDefined();
  });
});

describe("Animation presets", () => {
  it("should have fade in animation", () => {
    const fadeIn = MotionPresets.fadeIn;
    expect(fadeIn).toBeDefined();
    expect(fadeIn.opacity).toBe(0);
  });

  it("should have slide up animation", () => {
    const slideUp = MotionPresets.slideUp;
    expect(slideUp).toBeDefined();
    expect(slideUp.y).toBeLessThan(0);
  });
});
