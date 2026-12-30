import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { copy, services, servicePath, type Locale } from "@/lib/content";
import { companyInfo } from "@/lib/company";
import { Navigation } from "@/components/navigation";
import { Logo } from "@/components/logo";

export function Header({ locale }: { locale: Locale }) {
  return <Navigation locale={locale} />;
}

export function Footer({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const paths = [`/${locale}`, `/${locale}/services`, `/${locale}/projects`, `/${locale}/about`, `/${locale}/contact`];
  const company = companyInfo();
  return <footer className="footer container"><div className="footer-top"><div><Logo locale={locale} /><p>{t.footer}</p><p>{locale === "de" ? "KI, Cloud, Software und Gestaltung für die digitalen Herausforderungen von Unternehmen." : "AI, cloud, software and design for businesses navigating digital challenges."}</p><p>{company.email ? <a href={`mailto:${company.email}`}>{company.email}</a> : (locale === "de" ? "Geschäftliche E-Mail-Adresse noch nicht angegeben." : "Business email address not yet provided.")}</p>{company.phone && <p><a href={`tel:${company.phone.replace(/[ ()-]/g, "")}`}>{company.phone}</a></p>}{company.linkedIn && <p><a href={company.linkedIn}>LinkedIn</a></p>}{company.github && <p><a href={company.github}>GitHub</a></p>}</div><nav className="footer-links" aria-label={locale === "de" ? "Footer-Navigation" : "Footer navigation"}>{t.nav.map((label, index) => <Link key={label} href={paths[index]}>{label}</Link>)}<Link href={`/${locale}/industries`}>{locale === "de" ? "Branchen" : "Industries"}</Link>{services.map((service) => <Link key={service.slug} href={servicePath(locale, service)}>{service[locale].title}</Link>)}<Link href={`/${locale}/legal/imprint`}>{locale === "de" ? "Impressum (Entwurf)" : "Legal notice (draft)"}</Link><Link href={`/${locale}/legal/privacy`}>{locale === "de" ? "Datenschutz (Entwurf)" : "Privacy notice (draft)"}</Link><Link href={`/${locale}/legal/cookies`}>{locale === "de" ? "Cookie-Einstellungen" : "Cookie settings"}</Link></nav><div className="footer-action"><span>{t.footer}</span><Link href={`/${locale}/contact`}>{t.cta} <ArrowUpRight size={20} /></Link></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {company.name}. {t.rights}</span><a href="#top">{t.back} ↑</a></div></footer>;
}
