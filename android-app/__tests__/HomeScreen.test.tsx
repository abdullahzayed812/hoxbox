import React from "react";
import { render, screen } from "@testing-library/react-native";
import { describe, it, expect } from "vitest";
import HomeScreen from "../src/screens/home/HomeScreen";

// Mock dependencies
jest.mock("@react-navigation/native", () => ({
  useNavigation: () => ({ navigate: jest.fn() }),
  useRoute: () => ({ params: {} }),
}));

jest.mock("@tanstack/react-query", () => ({
  useQuery: () => ({
    data: [{ id: "1", title: "Test Series", totalEpisodes: 10 }],
    isLoading: false,
  }),
  useMutation: () => ({
    mutate: jest.fn(),
  }),
}));

jest.mock("../src/stores/authStore", () => ({
  useAuthStore: () => ({
    world: "classic",
    user: { coins: 100 },
  }),
}));

describe("HomeScreen", () => {
  it("renders without crashing", () => {
    render(<HomeScreen />);
    expect(screen.getByText("HOXBOX")).toBeTruthy();
  });

  it("renders trending section", () => {
    render(<HomeScreen />);
    expect(screen.getByText("🔥 Trending")).toBeTruthy();
  });

  it("renders continue watching section", () => {
    render(<HomeScreen />);
    expect(screen.getByText("Continue Watching")).toBeTruthy();
  });
});