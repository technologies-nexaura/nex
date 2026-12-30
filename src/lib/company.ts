import { z } from "zod";

function optionalValue(name: string, value: string | undefined, schema: z.ZodType<string>): string | undefined {
  if (!value?.trim()) return undefined;
  const parsed = schema.safeParse(value.trim());
  if (!parsed.success) {
    console.error(`Invalid company configuration: ${name}`);
    return undefined;
  }
  return parsed.data;
}

const text = z.string().min(1).max(500);
const email = z.string().email();
const phone = z.string().regex(/^\+?[0-9 ()-]{5,30}$/);
const socialUrl = z.string().url().refine((value) => {
  const url = new URL(value);
  return url.protocol === "https:" && !url.username && !url.password;
});

export function companyInfo() {
  return {
    name: "NexAura Technologies",
    legalName: optionalValue("BUSINESS_LEGAL_NAME", process.env.BUSINESS_LEGAL_NAME, text),
    email: optionalValue("NEXT_PUBLIC_BUSINESS_EMAIL", process.env.NEXT_PUBLIC_BUSINESS_EMAIL, email),
    phone: optionalValue("BUSINESS_PHONE", process.env.BUSINESS_PHONE, phone),
    registeredAddress: optionalValue("BUSINESS_REGISTERED_ADDRESS", process.env.BUSINESS_REGISTERED_ADDRESS, text),
    registration: optionalValue("BUSINESS_REGISTRATION", process.env.BUSINESS_REGISTRATION, text),
    vatId: optionalValue("BUSINESS_VAT_ID", process.env.BUSINESS_VAT_ID, text),
    linkedIn: optionalValue("BUSINESS_LINKEDIN_URL", process.env.BUSINESS_LINKEDIN_URL, socialUrl),
    github: optionalValue("BUSINESS_GITHUB_URL", process.env.BUSINESS_GITHUB_URL, socialUrl),
  };
}
