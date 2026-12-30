import { z } from "zod";

export const budgetOptions = ["under-2500", "2500-5000", "5000-10000", "10000-25000", "25000-50000", "50000-plus"] as const;
export const timelineOptions = ["immediately", "within-1-month", "within-3-months", "flexible"] as const;
export const serviceOptions = ["ai-solutions", "ai-automation", "cloud-solutions", "software-development", "media-design", "it-consulting"] as const;

export const enquiryConsent = {
  version: "2026-12-30",
  en: "I agree to my details being processed to handle my enquiry and contact me about it.",
  de: "Ich bin damit einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage verarbeitet und zur Kontaktaufnahme verwendet werden.",
} as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100).refine((value) => !/[\r\n]/.test(value)),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(100).optional(),
  country: z.string().trim().min(2).max(100),
  service: z.enum(serviceOptions),
  budget: z.enum(budgetOptions),
  timeline: z.enum(timelineOptions),
  message: z.string().trim().min(10).max(5000),
  consent: z.literal(true),
});

export const submissionSchema = contactSchema.extend({
  locale: z.enum(["en", "de"]),
  consentVersion: z.literal(enquiryConsent.version),
  token: z.string().min(1).max(2048),
});

export type ContactValues = z.infer<typeof contactSchema>;
