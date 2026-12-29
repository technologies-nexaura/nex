import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { copy, type Locale } from "@/lib/content";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

export function Label({ children }: { children: React.ReactNode }) {
  return <div className="section-label"><span aria-hidden="true" />{children}</div>;
}

export function SectionHeading({ label, title, description }: { label: string; title: string; description?: string }) {
  return <div className="section-heading"><div><Label>{label}</Label><h2>{title}</h2></div>{description && <p>{description}</p>}</div>;
}

export function ContactBanner({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <section className="contact-banner"><Reveal className="container banner-inner"><div><Label>{t.contactLabel}</Label><h2>{locale === "de" ? "Eine große Idee? Lassen Sie sie uns gemeinsam gestalten." : "Have an ambitious idea? Let’s build it together."}</h2><p>{t.contactText}</p></div><Button asChild><Link href={`/${locale}/contact`}>{locale === "de" ? "Projekt besprechen" : "Discuss your project"}<ArrowUpRight size={18} /></Link></Button></Reveal></section>;
}

export function Why({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <section className="why section-pad"><Reveal className="container why-grid"><div><Label>{t.whyLabel}</Label><h2>{t.whyTitle}</h2></div><div><p>{t.whyText}</p><div className="principles">{t.principles.map((item) => <span key={item}><Check size={16} />{item}</span>)}</div><Link className="inline-link" href={`/${locale}/about`}>{t.nav[3]} <ArrowRight size={16} /></Link></div></Reveal></section>;
}
