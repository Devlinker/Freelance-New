import { render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { About } from "@/components/portfolio/About";

beforeAll(() => {
  if (!("IntersectionObserver" in globalThis)) {
    class MockIntersectionObserver implements IntersectionObserver {
      readonly root = null;
      readonly rootMargin = "";
      readonly thresholds = [];
      disconnect() {}
      observe() {}
      takeRecords(): IntersectionObserverEntry[] {
        return [];
      }
      unobserve() {}
    }
    Object.defineProperty(globalThis, "IntersectionObserver", {
      writable: true,
      value: MockIntersectionObserver,
    });
  }
});

describe("About team introduction", () => {
  it("renders the duo introduction, disciplines, and combined toolkit", () => {
    render(<About />);

    expect(screen.getByText("About Us")).toBeInTheDocument();
    expect(screen.getByText("Web · SEO · Meta Ads")).toBeInTheDocument();
    expect(screen.getByText("Combined Toolkit")).toBeInTheDocument();
    expect(screen.getByText("SEO Analysis")).toBeInTheDocument();
    expect(screen.getByText("Meta Ads")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Start a Project With Our Team/i })).toBeInTheDocument();
  });
});
