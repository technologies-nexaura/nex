import { jsonLd, siteUrl } from "@/lib/seo";

export function BreadcrumbSchema({ items }: { items: { name: string; path: string }[] }) {
  const base = siteUrl();
  if (!base) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: `${base}${item.path}` })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />;
}
