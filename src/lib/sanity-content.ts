import { createClient } from "@sanity/client";
import { z } from "zod";
import { projects as localProjects, type Project } from "./projects";
import { serviceBenefits, serviceDeliverables, serviceDetails } from "./service-details";
import { serviceOptions } from "./contact";

const localizedText = z.object({ en: z.string().min(1), de: z.string().min(1) });
const localizedArray = z.object({ en: z.array(z.string()).min(1), de: z.array(z.string()).min(1) });
const seoSchema = z.object({ title: localizedText.optional(), description: localizedText.optional() }).nullable().optional();
const companySchema = z.object({
  title: localizedText,
  introduction: localizedText,
  overview: localizedText,
  sections: z.array(z.object({ heading: localizedText, body: localizedText })).min(1),
  seo: seoSchema,
});
const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  classification: z.enum(["client", "concept", "internal", "prototype"]),
  featured: z.boolean().nullable().optional(),
  clientPermission: z.boolean().optional(),
  title: localizedText, category: localizedText, description: localizedText,
  challenge: localizedText, solution: localizedText, implementation: localizedText,
  architecture: localizedText.nullable().optional(), features: localizedArray.nullable().optional(), applications: localizedArray.nullable().optional(),
  technologies: localizedArray, outcomes: localizedText,
  services: z.array(z.string()).nullable().optional(),
  images: z.array(z.object({ src: z.string().url().startsWith("https://cdn.sanity.io/"), alt: localizedText })).nullable().optional(),
  seo: seoSchema,
});
const serviceContentSchema = z.object({
  value: z.string().min(1),
  problems: z.array(z.string().min(1)).min(1),
  capabilities: z.array(z.string().min(1)).min(1),
  technologies: z.array(z.string().min(1)).min(1),
  useCases: z.array(z.string().min(1)).min(1),
  deliverables: z.array(z.string().min(1)).min(1),
  process: z.string().min(1),
  benefits: z.string().min(1),
  faq: z.array(z.object({ question: z.string().min(1), answer: z.string().min(1) })).min(1),
});

export async function getServiceLanding(slug: typeof serviceOptions[number]) {
  const sanity = client();
  if (sanity) {
    const data: unknown = await sanity.fetch('*[_type == "serviceLanding" && serviceKey == $slug] | order(_updatedAt desc)[0]{en,de}', { slug }, { next: { revalidate: 60 } });
    if (data !== null) return z.object({ en: serviceContentSchema, de: serviceContentSchema }).parse(data);
  }
  return {
    en: { ...serviceDetails[slug].en, deliverables: serviceDeliverables[slug].en, benefits: serviceBenefits[slug].en },
    de: { ...serviceDetails[slug].de, deliverables: serviceDeliverables[slug].de, benefits: serviceBenefits[slug].de },
  };
}

function client() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
  if (!projectId && !dataset) return undefined;
  if (!projectId || !dataset) throw new Error("Both Sanity project ID and dataset must be configured.");
  return createClient({ projectId, dataset, apiVersion: "2025-03-01", useCdn: false, perspective: "published" });
}

export async function getCompany() {
  const sanity = client();
  if (!sanity) return null;
  const data: unknown = await sanity.fetch('*[_type == "company"] | order(_updatedAt desc)[0]{title,introduction,overview,sections[]{heading,body},seo{title,description}}', {}, { next: { revalidate: 60 } });
  if (data === null) return null;
  return companySchema.parse(data);
}

export async function getProjects(): Promise<Project[]> {
  const sanity = client();
  if (!sanity) return localProjects;
  const data: unknown = await sanity.fetch('*[_type == "project"] | order(featured desc, _updatedAt desc){"slug":slug.current,classification,featured,clientPermission,title,category,description,challenge,solution,implementation,architecture,features,applications,technologies,outcomes,services,images[]{"src":asset->url,alt},seo{title,description}}', {}, { next: { revalidate: 60 } });
  const entries = z.array(projectSchema).parse(data);
  if (!entries.length) return localProjects;
  return entries.filter((entry) => entry.classification !== "client" || entry.clientPermission === true).map((entry) => ({
    slug: entry.slug, type: entry.classification, featured: entry.featured ?? false, services: entry.services ?? [],
    images: entry.images ?? [],
    seo: entry.seo ?? undefined,
    content: {
      en: { title: entry.title.en, category: entry.category.en, description: entry.description.en, challenge: entry.challenge.en, solution: entry.solution.en, implementation: entry.implementation.en, architecture: entry.architecture?.en, features: entry.features?.en, applications: entry.applications?.en, technologies: entry.technologies.en, outcomes: entry.outcomes.en },
      de: { title: entry.title.de, category: entry.category.de, description: entry.description.de, challenge: entry.challenge.de, solution: entry.solution.de, implementation: entry.implementation.de, architecture: entry.architecture?.de, features: entry.features?.de, applications: entry.applications?.de, technologies: entry.technologies.de, outcomes: entry.outcomes.de },
    },
  }));
}
