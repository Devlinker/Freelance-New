import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { Contact } from "@/components/portfolio/Contact";
import {
  buildEnquiry,
  contactSchema,
  mailtoUrl,
  submitWeb3Form,
  WEB3FORMS_ENDPOINT,
  whatsappUrl,
} from "@/lib/contact";
import { site } from "@/lib/site";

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

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  window.sessionStorage.clear();
});

const sample = {
  name: "Priya",
  email: "priya@shop.in",
  phone: "",
  projectType: "Business Website",
  budget: "Not sure yet",
  message: "Need a site for my bakery.",
};

describe("contact form helpers", () => {
  it("sends the enquiry to the WhatsApp number with the details filled in", () => {
    const url = whatsappUrl("+91 90000 00000", buildEnquiry(sample));
    expect(url.startsWith("https://wa.me/919000000000?text=")).toBe(true);
    expect(decodeURIComponent(url.split("text=")[1] ?? "")).toContain("Project type: Business Website");
  });

  it("opens an email with the project type in the subject", () => {
    expect(decodeURIComponent(mailtoUrl("me@x.com", sample))).toContain("subject=Website enquiry — Business Website (Priya)");
  });

  it("rejects a missing email address and newline header injection", () => {
    expect(contactSchema.safeParse({ ...sample, email: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...sample, name: "Priya\r\nBcc: spam@test.com" }).success).toBe(false);
  });

  it("submits validated enquiry payload to Web3Forms", async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, message: "Submitted" }),
    } as Response);

    const res = await submitWeb3Form(sample, site.web3formsKey, mockFetch as unknown as typeof fetch);

    expect(res.ok).toBe(true);
    expect(mockFetch).toHaveBeenCalledTimes(1);
    const [url, init] = mockFetch.mock.calls[0] ?? [];
    expect(url).toBe(WEB3FORMS_ENDPOINT);
    const body = JSON.parse(String((init as RequestInit).body));
    expect(body).toMatchObject({
      access_key: "8ab489ec-cb99-4661-a4ba-fdf9a6d6bf1e",
      email: "priya@shop.in",
      replyto: "priya@shop.in",
      project_type: "Business Website",
      botcheck: false,
    });
  });

  it("returns an error message when Web3Forms rejects a submission", async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ success: false, message: "Invalid key" }),
    } as Response);

    const res = await submitWeb3Form(sample, "bad-key", mockFetch as unknown as typeof fetch);
    expect(res).toEqual({ ok: false, message: "Invalid key" });
  });
});

describe("Contact component security and Web3Forms submission", () => {
  function fillValidForm() {
    fireEvent.change(screen.getByLabelText(/Your name/i), { target: { value: "Priya" } });
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: "priya@shop.in" } });
    fireEvent.click(screen.getByLabelText("Business Website"));
    fireEvent.click(screen.getByLabelText("Not sure yet"));
    fireEvent.change(screen.getByLabelText(/Tell us about your project/i), {
      target: { value: "Need a site and SEO setup for my bakery." },
    });
  }

  it("blocks honeypot bot submissions without calling fetch", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const { container } = render(<Contact />);
    fillValidForm();

    const honeypot = container.querySelector('input[name="botcheck"]') as HTMLInputElement;
    fireEvent.click(honeypot);
    fireEvent.click(screen.getByRole("button", { name: /Send via Email/i }));

    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("submits via Web3Forms and enforces cooldown on duplicate clicks", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-01T12:00:00.000Z"));

    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, message: "Email sent" }),
    } as Response);

    render(<Contact />);
    vi.advanceTimersByTime(1500);

    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: /Send via Email/i }));

    expect(await screen.findByText(/Enquiry sent!/i)).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(1500);
    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: /Send via Email/i }));

    expect(await screen.findByText(/wait a few seconds before sending another/i)).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });
});

