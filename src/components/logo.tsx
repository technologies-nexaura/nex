import Link from "next/link";
import type { Locale } from "@/lib/content";

export function Logo({ locale }: { locale: Locale }) {
  return (
    <Link className="logo" href={`/${locale}`} aria-label={locale === "de" ? "NexAura Technologies – Startseite" : "NexAura Technologies home"}>
      <span className="logo-symbol" aria-hidden="true">✳</span>
      <span>Nex<span>Aura</span><small>TECHNOLOGIES</small></span>
    </Link>
  );
}
