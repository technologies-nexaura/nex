import type { MetadataRoute } from "next";
import { locales, services, servicePath } from "@/lib/content";
import { getProjects } from "@/lib/sanity-content";
import { siteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  if (!base) return [];
  const projects = await getProjects();
  return locales.flatMap((locale) => [
    ...["", "/about", "/contact", "/services", "/projects", ...projects.map((project) => `/projects/${project.slug}`)].map((path) => ({ url: `${base}/${locale}${path}` })),
    ...services.map((service) => ({ url: `${base}${servicePath(locale, service)}` })),
  ]);
}
