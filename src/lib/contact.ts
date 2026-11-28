import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z
    .string()
    .trim()
    .max(20)
    .regex(/^[+\d\s()-]*$/, "Use digits, spaces and + only"),
  projectType: z.string().min(1, "Choose a project type"),
  budget: z.string().min(1, "Choose a budget range"),
  message: z.string().trim().min(10, "Tell me a little more (10+ characters)").max(1500),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function buildEnquiry(d: ContactInput) {
  return [
    `Hi! I'd like to discuss a website project.`,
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
