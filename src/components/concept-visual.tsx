import type { Locale } from "@/lib/content";

export function ConceptVisual({ locale }: { locale: Locale }) {
  return <div className="concept-visual">
    <div className="concept-visual-label">{locale === "de" ? "ILLUSTRATION / KONZEPT" : "ILLUSTRATIVE CONCEPT"}</div>
    <svg viewBox="0 0 600 390" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="concept-panel" x1="80" y1="60" x2="510" y2="340" gradientUnits="userSpaceOnUse"><stop stopColor="#203C64" /><stop offset="1" stopColor="#0B192D" /></linearGradient>
        <linearGradient id="concept-accent" x1="100" y1="120" x2="500" y2="300" gradientUnits="userSpaceOnUse"><stop stopColor="#6DE0F2" /><stop offset="1" stopColor="#A48DF3" /></linearGradient>
      </defs>
      <rect x="57" y="52" width="486" height="284" rx="10" fill="#050E1D" fillOpacity=".48" stroke="#47749F" strokeOpacity=".35" />
      <rect x="85" y="75" width="430" height="245" rx="8" fill="url(#concept-panel)" stroke="#77AED5" strokeOpacity=".5" />
      <path d="M85 110h430M207 110v210" stroke="#75A9D0" strokeOpacity=".25" />
      <circle cx="104" cy="93" r="3" fill="#79D3EB" /><circle cx="116" cy="93" r="3" fill="#739CCA" /><circle cx="128" cy="93" r="3" fill="#8A89C9" />
      <rect x="105" y="132" width="78" height="7" rx="3.5" fill="#8BB2D3" fillOpacity=".45" />
      <rect x="105" y="157" width="83" height="26" rx="4" fill="#5CA6D1" fillOpacity=".18" />
      <rect x="116" y="166" width="58" height="6" rx="3" fill="#A4D7ED" fillOpacity=".7" />
      <rect x="105" y="198" width="63" height="6" rx="3" fill="#9DBED8" fillOpacity=".35" />
      <rect x="105" y="222" width="73" height="6" rx="3" fill="#9DBED8" fillOpacity=".35" />
      <rect x="105" y="246" width="55" height="6" rx="3" fill="#9DBED8" fillOpacity=".35" />
      <circle cx="244" cy="148" r="14" fill="#4AB9E7" fillOpacity=".18" stroke="#83D9F0" strokeOpacity=".65" />
      <path d="m239 148 4 4 8-9" stroke="#91E5F5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="268" y="140" width="164" height="7" rx="3.5" fill="#C5E4F6" fillOpacity=".7" />
      <rect x="268" y="154" width="120" height="5" rx="2.5" fill="#9AB9D3" fillOpacity=".45" />
      <rect x="228" y="184" width="256" height="82" rx="5" fill="#0E2039" stroke="#5B8CB6" strokeOpacity=".45" />
      <rect x="245" y="201" width="177" height="6" rx="3" fill="#C2E2F4" fillOpacity=".65" />
      <rect x="245" y="216" width="214" height="5" rx="2.5" fill="#A3C5DD" fillOpacity=".4" />
      <rect x="245" y="230" width="193" height="5" rx="2.5" fill="#A3C5DD" fillOpacity=".4" />
      <rect x="245" y="244" width="79" height="6" rx="3" fill="url(#concept-accent)" fillOpacity=".75" />
      <rect x="228" y="281" width="256" height="19" rx="4" fill="#09182C" stroke="#679BC5" strokeOpacity=".35" />
      <path d="M470 290h-12m8-4 4 4-4 4" stroke="#85CDE8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M45 274 20 260m25 14-4-27m516-131 22-13m-22 13 2-23" stroke="url(#concept-accent)" strokeOpacity=".65" />
    </svg>
  </div>;
}
