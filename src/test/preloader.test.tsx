import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Preloader, PRELOADER_DURATION_MS } from "@/components/portfolio/Preloader";

vi.mock("lottie-react", () => ({
  Lottie: () => <div data-testid="lottie-mock" />,
}));

afterEach(() => {
  vi.useRealTimers();
  document.documentElement.style.overflow = "";
});

describe("Preloader", () => {
  it("renders centered 450px loading stage for 3 seconds and unlocks scroll on finish", async () => {
    vi.useFakeTimers();

    render(<Preloader />);

    const status = screen.getByRole("status", { name: /Loading Dev Linker/i });
    expect(status).toBeInTheDocument();
    expect(status.querySelector(".max-w-\\[450px\\]")).toBeInTheDocument();
    expect(document.documentElement.style.overflow).toBe("hidden");

    await act(async () => {
      await vi.advanceTimersByTimeAsync(PRELOADER_DURATION_MS - 100);
    });
    expect(document.documentElement.style.overflow).toBe("hidden");

    await act(async () => {
      await vi.advanceTimersByTimeAsync(150);
    });
    expect(document.documentElement.style.overflow).toBe("");
  });
});

