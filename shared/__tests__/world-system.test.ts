import { describe, it, expect } from "vitest";
import { WORLDS, WorldSystem } from "../world-system";

describe("WorldSystem", () => {
  it("should export all 4 worlds", () => {
    expect(Object.keys(WORLDS)).toHaveLength(4);
    expect(WORLDS).toHaveProperty("classic");
    expect(WORLDS).toHaveProperty("boy");
    expect(WORLDS).toHaveProperty("girl");
    expect(WORLDS).toHaveProperty("femboy");
  });

  it("should have correct world names", () => {
    expect(WORLDS.classic.name).toBe("Classic World");
    expect(WORLDS.boy.name).toBe("Boy World");
    expect(WORLDS.girl.name).toBe("Girl World");
    expect(WORLDS.femboy.name).toBe("Femboy World");
  });

  it("should have unique IDs", () => {
    const ids = Object.values(WORLDS).map(w => w.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(4);
  });
});

describe("ClassicWorld", () => {
  it("should have correct theme colors", () => {
    expect(WORLDS.classic.theme.primary).toBe("#E50914");
    expect(WORLDS.classic.theme.secondary).toBe("#B81D24");
  });

  it("should have smooth motion type", () => {
    expect(WORLDS.classic.motion.type).toBe("smooth");
  });
});

describe("BoyWorld", () => {
  it("should have anime theme colors", () => {
    expect(WORLDS.boy.theme.primary).toBe("#00BFFF");
    expect(WORLDS.boy.motion.type).toBe("dynamic");
  });
});
