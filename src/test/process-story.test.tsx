import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ProcessStory } from "@/components/site-sections";

describe("ProcessStory 5-step photo workflow", () => {
  beforeEach(() => {
    window.scrollTo = vi.fn();
  });

  afterEach(() => {
    cleanup();
  });

  it("synchronizes active card and right-side photo across all five steps via Next Step, Previous, and stepper clicks", async () => {
    render(<ProcessStory />);

    const expectedAlts = [
      /smartphone/i,
      /arriving with their vacuum tanker/i,
      /heavy suction pipe/i,
      /removing sludge and waste/i,
      /clean paved walkway after completing/i,
    ] as const;

    // Starts on Step 01
    expect(screen.getByText("Step 01 of 05")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: expectedAlts[0] })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();

    // Advance through Steps 02 -> 05 using Next Step
    const nextBtn = screen.getByRole("button", { name: "Next Step" });
    for (let step = 1; step < 5; step += 1) {
      fireEvent.click(nextBtn);
      expect(await screen.findByText(`Step 0${step + 1} of 05`)).toBeInTheDocument();
      const pattern = expectedAlts[step]!;
      expect(screen.getByRole("img", { name: pattern })).toBeInTheDocument();
    }
    expect(nextBtn).toBeDisabled();

    // Step backward to Step 04 using Previous
    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(await screen.findByText("Step 04 of 05")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: expectedAlts[3] })).toBeInTheDocument();

    // Jump directly to each numbered step in top navigation
    const stepNames = [
      /Book Your Service/i,
      /Our Team Arrives/i,
      /Septic Tank Cleaning/i,
      /Waste Removal/i,
      /Cleaning Completed/i,
    ] as const;
    for (let index = 0; index < stepNames.length; index += 1) {
      const namePattern = stepNames[index]!;
      fireEvent.click(screen.getByRole("button", { name: namePattern }));
      expect(await screen.findByText(`Step 0${index + 1} of 05`)).toBeInTheDocument();
      const altPattern = expectedAlts[index]!;
      expect(screen.getByRole("img", { name: altPattern })).toBeInTheDocument();
    }
  }, 15000);
});
