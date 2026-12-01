import { z } from "zod";

const noControlChars = (value: string) => !/[\r\n\0]/.test(value);

const singleLine = (schema: z.ZodString) =>
  schema.refine(noControlChars, "Invalid line breaks in field");

export const contactSchema = z.object({
  name: singleLine(z.string().trim().min(2, "Please enter your name").max(100)),
  email: singleLine(z.string().trim().email("Please enter a valid email").max(255)),
  phone: singleLine(
    z
      .string()
      .trim()
      .max(20)
      .regex(/^[+\d\s()-]*$/, "Use digits, spaces and + only"),
  ),
  projectType: singleLine(z.string().trim().min(1, "Choose a project type").max(100)),
  budget: singleLine(z.string().trim().min(1, "Choose a budget range").max(100)),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(1500),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
export const CONTACT_COOLDOWN_MS = 30_000;
export const MIN_HUMAN_FILL_MS = 800;

export function buildEnquiry(d: ContactInput) {
  return [
    `Hi! I'd like to discuss a project.`,
    ``,
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    ...(d.phone ? [`Phone: ${d.phone}`] : []),
    `Project type: ${d.projectType}`,
    `Budget: ${d.budget}`,
    ``,
    d.message,
  ].join("\n");
}

export function whatsappUrl(number: string, text: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

export function mailtoUrl(email: string, d: ContactInput) {
  const subject = `Website enquiry — ${d.projectType} (${d.name})`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildEnquiry(d))}`;
}

export type Web3FormsResult = {
  ok: boolean;
  message: string;
};

/**
 * Submits a validated contact enquiry directly to Web3Forms from the browser.
 * Strips control characters from subject/header fields and uses a request timeout.
 */
export async function submitWeb3Form(
  data: ContactInput,
  accessKey: string,
  fetchFn: typeof fetch = fetch,
): Promise<Web3FormsResult> {
  if (!accessKey.trim()) {
    return { ok: false, message: "Email service key is not configured." };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12_000);

  try {
    const cleanSubject = `New enquiry: ${data.projectType} — ${data.name}`.replace(/[\r\n]+/g, " ");
    const response = await fetchFn(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      signal: controller.signal,
      body: JSON.stringify({
        access_key: accessKey,
        subject: cleanSubject,
        from_name: "Dev Linker Website",
        replyto: data.email,
        name: data.name,
        email: data.email,
        phone: data.phone || "Not provided",
        project_type: data.projectType,
        budget: data.budget,
        message: data.message,
        botcheck: false,
      }),
    });

    const payload = (await response.json().catch(() => null)) as
      | { success?: boolean; message?: string }
      | null;

    if (!response.ok || !payload?.success) {
      return {
        ok: false,
        message: payload?.message || "Unable to send email right now. Please try WhatsApp or try again shortly.",
      };
    }

    return {
      ok: true,
      message: "Enquiry sent! We've received your email and will reply within a day.",
    };
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return { ok: false, message: "Request timed out. Please try again or reach us on WhatsApp." };
    }
    return { ok: false, message: "Network error while sending email. Please check your connection and try again." };
  } finally {
    clearTimeout(timer);
  }
}
