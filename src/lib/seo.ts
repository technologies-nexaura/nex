import type { Metadata } from "next";
import type { Locale } from "./content";

export function siteUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    if (!["http:", "https:"].includes(url.protocol)) return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
}

export function pageMetadata(locale: Locale, title: string, description: string, paths: Record<Locale, string>): Metadata {
  const base = siteUrl();
  const current = base ? `${base}${paths[locale]}` : undefined;
  return {
    title,
    description,
    ...(base && { alternates: { canonical: current, languages: { en: `${base}${paths.en}`, de: `${base}${paths.de}`, "x-default": `${base}${paths.en}` } } }),
    openGraph: { type: "website", siteName: "NexAura Technologies", title, description, locale: locale === "de" ? "de_DE" : "en_US", ...(current && { url: current }), ...(base && { images: [`${base}/social-image`] }) },
    twitter: { card: "summary_large_image", title, description, ...(base && { images: [`${base}/social-image`] }) },
  };
}

export function jsonLd(value: object) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
