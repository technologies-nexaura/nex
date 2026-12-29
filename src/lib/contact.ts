import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  service: z.string().trim().min(1, "Please choose a service.").max(100),
  budget: z.string().trim().max(100).optional(),
  message: z.string().trim().min(10, "Please tell us a little more about your project.").max(5000),
});

export type ContactValues = z.infer<typeof contactSchema>;
