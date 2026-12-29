import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { copy, type Locale } from "@/lib/content";
import { Navigation } from "@/components/navigation";
import { Logo } from "@/components/logo";

export function Header({ locale }: { locale: Locale }) {
  return <Navigation locale={locale} />;
}

export function Footer({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const paths = [`/${locale}`, `/${locale}/services`, `/${locale}/projects`, `/${locale}/about`, `/${locale}/contact`];
  return <footer className="footer container"><div className="footer-top"><div><Logo locale={locale} /><p>{t.footerText}</p></div><nav className="footer-links" aria-label={locale === "de" ? "Footer-Navigation" : "Footer navigation"}>{t.nav.map((label, index) => <Link key={label} href={paths[index]}>{label}</Link>)}<Link href={`/${locale}/industries`}>{locale === "de" ? "Branchen" : "Industries"}</Link><Link href={`/${locale}/legal/imprint`}>{locale === "de" ? "Impressum (Entwurf)" : "Legal notice (draft)"}</Link><Link href={`/${locale}/legal/privacy`}>{locale === "de" ? "Datenschutz (Entwurf)" : "Privacy notice (draft)"}</Link></nav><div className="footer-action"><span>{t.footer}</span><Link href={`/${locale}/contact`}>{t.cta} <ArrowUpRight size={20} /></Link></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} NexAura Technologies. {t.rights}</span><a href="#top">{t.back} ↑</a></div></footer>;
}
