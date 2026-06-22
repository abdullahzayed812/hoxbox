import { describe, it, expect } from "vitest";
import { CharacterSystem, CharacterState } from "../character-system";

describe("CharacterSystem", () => {
  it("should export character system", () => {
    expect(CharacterSystem).toBeDefined();
  });

  describe("CharacterState", () => {
    it("should have default idle state", () => {
      const state = new CharacterState();
      expect(state.emotion).toBe("idle");
      expect(state.animation).toBe("idle");
    });

    it("should transition to happy state", () => {
      const state = new CharacterState();
      state.setEmotion("happy");
      expect(state.emotion).toBe("happy");
    });

    it("should play animation", () => {
      const state = new CharacterState();
      state.playAnimation("wave");
      expect(state.animation).toBe("wave");
      expect(state.isAnimating).toBe(true);
    });
  });
});
