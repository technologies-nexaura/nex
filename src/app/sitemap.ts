import type { MetadataRoute } from "next";
import { locales, services, servicePath } from "@/lib/content";
import { projects } from "@/lib/projects";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  if (!base) return [];
  return locales.flatMap((locale) => [
    ...["", "/about", "/contact", "/services", "/projects", ...projects.map((project) => `/projects/${project.slug}`)].map((path) => ({ url: `${base}/${locale}${path}` })),
    ...services.map((service) => ({ url: `${base}${servicePath(locale, service)}` })),
  ]);
}
