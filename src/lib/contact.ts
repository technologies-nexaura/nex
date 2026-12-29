import { z } from "zod";

export const budgetOptions = ["under-5000", "5000-10000", "10000-25000", "25000-50000", "50000-plus", "undecided"] as const;
export const serviceOptions = ["ai-solutions", "ai-automation", "cloud-solutions", "software-development", "media-design", "it-consulting"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100).refine((value) => !/[\r\n]/.test(value)),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(100).optional(),
  country: z.string().trim().min(2).max(100),
  service: z.enum(serviceOptions),
  budget: z.enum(budgetOptions),
  message: z.string().trim().min(10).max(5000),
  consent: z.literal(true),
});

export const submissionSchema = contactSchema.extend({
  locale: z.enum(["en", "de"]),
  token: z.string().min(1).max(2048),
});

export type ContactValues = z.infer<typeof contactSchema>;
