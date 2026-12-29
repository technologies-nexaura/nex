import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { ContactBanner, Label } from "@/components/content-blocks";
import { Button } from "@/components/ui/button";
import { copy, isLocale, services, servicePath } from "@/lib/content";

export async function generateStaticParams() {
  return services.flatMap((service) => [{ locale: "en", slug: service.slug }, { locale: "de", slug: service.deSlug }]);
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const service = services.find((item) => (locale === "en" ? item.slug : item.deSlug) === slug);
  return service ? { title: service[locale].title, description: service[locale].summary } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const service = services.find((item) => (locale === "en" ? item.slug : item.deSlug) === slug);
  if (!service) notFound();
  const t = copy[locale];
  const detail = service[locale];
  return <><section className="container page-section"><Link className="back-link" href={`/${locale}/services`}>← {t.nav[1]}</Link><Label>{t.servicePageLabel}</Label><h1>{detail.title}<span className="accent">.</span></h1><p className="page-intro">{detail.summary}</p><Button asChild><Link href={`/${locale}/contact`}>{t.consultation}<ArrowUpRight size={18} /></Link></Button><div className="detail-grid">{[[t.offer, detail.offer], [t.challenge, detail.challenge], [t.approach, detail.approach], [t.technology, detail.technology], [t.related, t.projectNote], [t.faq, `${t.faqQ} ${t.faqA}`]].map(([heading, text]) => <article key={heading}><h2>{heading}</h2><p>{text}</p></article>)}</div><div className="other-services">{services.filter((item) => item.slug !== service.slug).slice(0, 3).map((item) => <Link key={item.slug} href={servicePath(locale, item)}>{item[locale].title} <ArrowUpRight size={16} /></Link>)}</div></section><ContactBanner locale={locale} /></>;
}
