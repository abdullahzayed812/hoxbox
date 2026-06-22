import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { OverviewPage } from "../pages/OverviewPage";

describe("OverviewPage", () => {
  it("should render overview title", () => {
    render(<OverviewPage />);
    expect(screen.getByText("Dashboard Overview")).toBeInTheDocument();
  });

  it("should display stats cards", () => {
    render(<OverviewPage />);
    expect(screen.getByText("Total Users")).toBeInTheDocument();
    expect(screen.getByText("Active Sessions")).toBeInTheDocument();
  });
});
