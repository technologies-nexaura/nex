"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { copy, services, servicePath, type Locale } from "@/lib/content";
import { Logo } from "@/components/logo";

export function Navigation({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const t = copy[locale];
  const paths = [`/${locale}`, `/${locale}/services`, `/${locale}/projects`, `/${locale}/about`, `/${locale}/contact`];
  const other: Locale = locale === "en" ? "de" : "en";
  const currentService = services.find((s) => servicePath(locale, s) === pathname);
  const translatedPath = currentService ? servicePath(other, currentService) : pathname.replace(`/${locale}`, `/${other}`);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    }
    const desktop = window.matchMedia("(min-width: 901px)");
    function onBreakpointChange(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onBreakpointChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onBreakpointChange);
    };
  }, [open]);
  return <header className="header container" ref={headerRef}>
    <Logo locale={locale} />
    <nav id="main-navigation" className={open ? "navigation open" : "navigation"} aria-label={locale === "en" ? "Main navigation" : "Hauptnavigation"}>
      {t.nav.map((label, index) => {
        const active = pathname === paths[index] || ((index === 1 || index === 2) && pathname.startsWith(`${paths[index]}/`));
        return <Link key={label} href={paths[index]} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>;
      })}
      <Link href={translatedPath} hrefLang={other} lang={other} aria-label={other === "de" ? "Deutsch" : "English"} onClick={() => setOpen(false)} className="language-switch">{other.toUpperCase()} <span aria-hidden="true">↗</span></Link>
      <Link className="mobile-cta" href={`/${locale}/contact`} onClick={() => setOpen(false)}>{t.cta} <ArrowUpRight size={16} /></Link>
    </nav>
    <Link className="header-cta" href={`/${locale}/contact`}>{t.cta} <ArrowUpRight size={16} /></Link>
    <button ref={toggleRef} type="button" className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? (locale === "de" ? "Menü schließen" : "Close menu") : (locale === "de" ? "Menü öffnen" : "Open menu")} aria-expanded={open} aria-controls="main-navigation">{open ? <X /> : <Menu />}</button>
  </header>;
}
