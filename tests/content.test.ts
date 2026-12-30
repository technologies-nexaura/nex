import { describe, expect, it } from "vitest";
import { budgetOptions, contactSchema, enquiryConsent, submissionSchema, timelineOptions } from "../src/lib/contact";
import { locales, services, servicePath } from "../src/lib/content";
import { serviceDeliverables, serviceDetails } from "../src/lib/service-details";
import { filterProjects, projects } from "../src/lib/projects";
import { jsonLd, pageMetadata } from "../src/lib/seo";
import { industries, industryExamples } from "../src/lib/industries";

const valid = { name: "Jane Smith", email: "jane@example.com", company: "", country: "Germany", service: "ai-solutions", budget: "2500-5000", timeline: "flexible", message: "We need help with our knowledge base.", consent: true };

describe("enquiry validation", () => {
  it("accepts a complete enquiry and requires a security token for submission", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
    expect(submissionSchema.safeParse({ ...valid, locale: "en" }).success).toBe(false);
    expect(submissionSchema.safeParse({ ...valid, locale: "en", consentVersion: enquiryConsent.version, token: "verified-token" }).success).toBe(true);
  });
  it("rejects invalid email, service, budget, country, message and consent", () => {
    for (const patch of [{ email: "wrong" }, { service: "other" }, { budget: "" }, { timeline: "" }, { country: "" }, { message: "short" }, { consent: false }]) {
      expect(contactSchema.safeParse({ ...valid, ...patch }).success).toBe(false);
    }
  });
  it("accepts each requested budget and timeline", () => {
    expect(budgetOptions).toHaveLength(6);
    expect(timelineOptions).toHaveLength(4);
    for (const budget of budgetOptions) expect(contactSchema.safeParse({ ...valid, budget }).success).toBe(true);
    for (const timeline of timelineOptions) expect(contactSchema.safeParse({ ...valid, timeline }).success).toBe(true);
  });
});

describe("localized content", () => {
  it("provides unique paths and substantive details for every service in both languages", () => {
    for (const locale of locales) {
      expect(new Set(services.map((service) => servicePath(locale, service))).size).toBe(6);
      for (const service of services) {
        const detail = serviceDetails[service.slug][locale];
        expect(detail.problems.length).toBeGreaterThan(0);
        expect(detail.capabilities.length).toBeGreaterThan(0);
        expect(detail.useCases.length).toBeGreaterThan(0);
        expect(detail.faq.length).toBeGreaterThan(1);
        expect(serviceDeliverables[service.slug][locale].length).toBeGreaterThan(1);
      }
    }
  });
  it("labels the example as a concept and has both translations", () => {
    expect(projects[0].type).toBe("concept");
    for (const locale of locales) expect(projects[0].content[locale].outcomes).toBeTruthy();
  });
  it("filters all project classifications and combines localized criteria", () => {
    const fixtures = (["client", "internal", "concept", "prototype"] as const).map((type) => ({ ...projects[0], type, slug: type }));
    expect(filterProjects(fixtures, "en", "all", "", "")).toHaveLength(4);
    for (const type of ["client", "internal", "concept", "prototype"] as const) {
      expect(filterProjects(fixtures, "en", type, "", "").map((project) => project.slug)).toEqual([type]);
    }
    expect(filterProjects(fixtures, "de", "concept", "KI / WISSENSMANAGEMENT", "Weboberfläche")).toHaveLength(1);
    expect(filterProjects(fixtures, "de", "concept", "KI / WISSENSMANAGEMENT", "Monitoring")).toHaveLength(0);
  });
  it("provides unique bilingual industry content and valid related services", () => {
    expect(industries).toHaveLength(8);
    expect(new Set(industries.map((industry) => industry.slug)).size).toBe(8);
    for (const industry of industries) {
      for (const locale of locales) {
        expect(Object.values(industry[locale]).every(Boolean)).toBe(true);
        expect(industryExamples[industry.slug][locale]).toBeTruthy();
      }
      expect(industry.services.every((slug) => services.some((service) => service.slug === slug))).toBe(true);
    }
  });
  it("creates language alternates only with a configured domain and escapes JSON-LD", () => {
    const original = process.env.NEXT_PUBLIC_SITE_URL;
    process.env.NEXT_PUBLIC_SITE_URL = "https://example.com";
    const metadata = pageMetadata("de", "Titel", "Beschreibung", { en: "/en", de: "/de" });
    expect(metadata.alternates?.canonical).toBe("https://example.com/de");
    expect(metadata.alternates?.languages?.en).toBe("https://example.com/en");
    if (original === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
    else process.env.NEXT_PUBLIC_SITE_URL = original;
    expect(jsonLd({ text: "</script>" })).not.toContain("</script>");
  });
});
