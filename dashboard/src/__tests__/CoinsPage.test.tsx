import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { CoinsPage } from "../pages/CoinsPage";

describe("CoinsPage", () => {
  it("should render coins page title", () => {
    render(<CoinsPage />);
    expect(screen.getByText("Entertainment Coins")).toBeInTheDocument();
  });

  it("should display earned stats", () => {
    render(<CoinsPage />);
    expect(screen.getByText("Earned (Watching)")).toBeInTheDocument();
  });

  it("should display spent stats", () => {
    render(<CoinsPage />);
    expect(screen.getByText("Spent (Store)")).toBeInTheDocument();
  });

  it("should show free coins message", () => {
    render(<CoinsPage />);
    expect(screen.getByText("Free coins from watching")).toBeInTheDocument();
  });
});
