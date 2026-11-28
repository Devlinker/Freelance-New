import { describe, expect, it } from "vitest";
import { buildEnquiry, contactSchema, mailtoUrl, whatsappUrl } from "@/lib/contact";

const sample = {
  name: "Priya",
  email: "priya@shop.in",
  phone: "",
  projectType: "Business Website",
  budget: "Not sure yet",
  message: "Need a site for my bakery.",
};

describe("contact form", () => {
  it("sends the enquiry to the WhatsApp number with the details filled in", () => {
    const url = whatsappUrl("+91 90000 00000", buildEnquiry(sample));
    expect(url.startsWith("https://wa.me/919000000000?text=")).toBe(true);
    expect(decodeURIComponent(url.split("text=")[1] ?? "")).toContain("Project type: Business Website");
  });

  it("opens an email with the project type in the subject", () => {
    expect(decodeURIComponent(mailtoUrl("me@x.com", sample))).toContain("subject=Website enquiry — Business Website (Priya)");
  });

  it("rejects a missing email address", () => {
    expect(contactSchema.safeParse({ ...sample, email: "" }).success).toBe(false);
  });
});
