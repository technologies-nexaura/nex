const intelligenceNodes = Array.from({ length: 11 * 7 }, (_, index) => {
  const column = index % 11;
  const row = Math.floor(index / 11);
  return {
    x: 219 + column * 27 + Math.sin(index * 2.7) * 7,
    y: 170 + row * 28 + Math.cos(index * 1.9) * 7,
  };
});

export function HeroArt() {
  return <div className="hero-cinematic" aria-hidden="true" />;
}

export function HeroIllustration() {
  return <div className="hero-illustration" aria-hidden="true">
    <svg viewBox="0 0 760 700" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="ai-ambient"><stop stopColor="#2859d2" stopOpacity=".4" /><stop offset=".55" stopColor="#1f2c8a" stopOpacity=".13" /><stop offset="1" stopColor="#070d1d" stopOpacity="0" /></radialGradient>
        <radialGradient id="ai-core"><stop stopColor="#d2f7ff" stopOpacity=".8" /><stop offset=".16" stopColor="#29a9ff" stopOpacity=".42" /><stop offset=".65" stopColor="#642de2" stopOpacity=".2" /><stop offset="1" stopColor="#120c45" stopOpacity=".1" /></radialGradient>
        <linearGradient id="ai-light" x1="120" y1="180" x2="630" y2="510" gradientUnits="userSpaceOnUse"><stop stopColor="#39dcff" /><stop offset=".5" stopColor="#719bff" /><stop offset="1" stopColor="#de53ed" /></linearGradient>
        <linearGradient id="ai-glass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#172a5d" stopOpacity=".88" /><stop offset="1" stopColor="#080e27" stopOpacity=".75" /></linearGradient>
        <linearGradient id="ai-floor" x1="190" y1="390" x2="570" y2="580" gradientUnits="userSpaceOnUse"><stop stopColor="#0d3e64" stopOpacity=".85" /><stop offset=".55" stopColor="#111842" stopOpacity=".9" /><stop offset="1" stopColor="#42185e" stopOpacity=".8" /></linearGradient>
        <filter id="ai-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="7" /></filter>
        <filter id="ai-haze" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="24" /></filter>
        <clipPath id="ai-mind-clip">
          <path d="M223 252C215 224 226 204 249 196C251 169 270 151 298 151C310 130 344 128 364 146C381 128 416 132 427 151C455 146 479 161 483 185C511 190 522 209 517 229C535 243 533 265 521 279C528 301 515 320 493 325C484 343 463 350 444 342C427 356 403 353 386 342C370 355 349 355 333 343C313 353 289 349 276 336C254 338 236 328 233 311C212 301 209 274 223 252Z" />
        </clipPath>
      </defs>
      <ellipse cx="378" cy="330" rx="360" ry="310" fill="url(#ai-ambient)" />
      <ellipse cx="374" cy="516" rx="237" ry="82" fill="#287fe8" opacity=".18" filter="url(#ai-haze)" />
      <g stroke="#4aa5ec" strokeWidth="1" opacity=".17">
        <path d="M28 504 369 314 724 506M52 537 369 360 706 538M95 564 369 410 667 565M149 590 369 467 614 594" />
        <path d="M84 473 343 618M151 438 442 601M222 399 530 571M515 402 203 575M587 442 288 610M662 483 398 629" />
        <path d="M95 564 151 438 222 399 369 360 515 402 587 442 667 565" />
      </g>
      <g fill="#9adfff" opacity=".65">
        {Array.from({ length: 45 }, (_, i) => <circle key={i} cx={25 + (i * 131) % 705} cy={95 + (i * 83) % 515} r={i % 7 === 0 ? 1.8 : .8} />)}
      </g>

      <g stroke="url(#ai-light)" strokeWidth="1.2">
        <path d="M147 401 375 272 607 401 377 535Z" fill="#061327" strokeOpacity=".6" />
        <path d="M147 401v20l230 134 230-134v-20L377 535Z" fill="#071127" strokeOpacity=".45" />
        <path d="M169 397 375 282 585 398 377 515Z" fill="url(#ai-floor)" />
        <path d="M187 397 375 292 565 398 377 504Z" strokeOpacity=".45" />
        <path d="M214 397 375 307 538 398 377 488Z" strokeOpacity=".3" />
        <path d="M157 416 377 544 597 416" strokeWidth="3" opacity=".7" filter="url(#ai-glow)" />
        <path d="M157 416 377 544 597 416" strokeWidth="1.8" />
      </g>
      <g stroke="#76dcff" strokeOpacity=".55">
        <path d="m222 410 78 44 31-18m-88-39 79 44 28-16m-77-41 78 44 23-13M528 410l-77 44-31-18m87-39-79 44-28-16m77-41-78 44-23-13" />
        <path d="m259 434 0 24 31 18m182-42v24l-31 18M313 458v27l42 24m87-51v27l-42 24" />
      </g>

      <g opacity=".92">
        <path d="m98 235 109-61v162l-109 61Z" fill="url(#ai-glass)" stroke="#4fcfff" strokeOpacity=".8" />
        <path d="m105 243 94-53v25l-94 53Z" fill="#133256" />
        <path d="m110 251 27-15m-27 21 53-30m-53 40 77-43m-77 51 61-34m-61 43 70-39m-70 48 44-25m-44 34 71-40m-71 49 56-32" stroke="#69cfff" strokeOpacity=".55" />
        <path d="m110 332 13-7 7-14 10 5 10-19 9 2 11-20 18-10v36l-78 44Z" fill="#2b94d9" fillOpacity=".22" stroke="#66d8ff" />
        <path d="m552 173 109 62v162l-109-61Z" fill="url(#ai-glass)" stroke="#b970ff" strokeOpacity=".8" />
        <path d="m559 191 94 53v25l-94-53Z" fill="#2a2358" />
        <ellipse cx="606" cy="262" rx="25" ry="31" stroke="#b278ff" strokeWidth="2" transform="rotate(-25 606 262)" />
        <ellipse cx="606" cy="262" rx="17" ry="22" stroke="#62d8ff" transform="rotate(-25 606 262)" />
        <path d="m564 302 76 43m-76-34 59 33m-59-24 67 38m-67-29 46 26" stroke="#a2caff" strokeOpacity=".55" />
        <path d="m249 124 100-56v89l-100 56Z" fill="url(#ai-glass)" stroke="#7ab5ff" strokeOpacity=".6" />
        <path d="m258 132 40-22m-40 29 73-40m-73 48 59-33m-59 40 67-37m-67 44 50-28" stroke="#80c7ff" strokeOpacity=".45" />
        <path d="m417 67 102 58v90l-102-58Z" fill="url(#ai-glass)" stroke="#be7bff" strokeOpacity=".65" />
        <path d="m426 87 81 46m-81-38 62 35m-62-27 72 41m-72-33 53 30m-53-22 75 43" stroke="#b0b8ff" strokeOpacity=".5" />
      </g>

      <g stroke="url(#ai-light)">
        <path d="M287 317v98l88 51 89-51v-98" strokeOpacity=".65" />
        <path d="M312 333v69l63 36 64-36v-69" strokeOpacity=".45" />
        <path d="M375 344v121M287 370l88 51 89-51" strokeOpacity=".5" />
        <path d="m287 415 88 51 89-51" strokeWidth="4" opacity=".7" filter="url(#ai-glow)" />
        <path d="m287 415 88 51 89-51" strokeWidth="2" />
      </g>
      <ellipse cx="372" cy="250" rx="176" ry="128" fill="url(#ai-core)" filter="url(#ai-haze)" />
      <g clipPath="url(#ai-mind-clip)">
        <rect x="200" y="130" width="340" height="230" fill="url(#ai-core)" />
        <g stroke="url(#ai-light)" strokeOpacity=".52" strokeWidth="1">
          {intelligenceNodes.map((node, i) => <g key={i}>
            {i % 11 < 10 && <path d={`M${node.x} ${node.y} L${intelligenceNodes[i + 1].x} ${intelligenceNodes[i + 1].y}`} />}
            {i < 66 && <path d={`M${node.x} ${node.y} L${intelligenceNodes[i + 11].x} ${intelligenceNodes[i + 11].y}`} />}
            {i < 66 && i % 11 < 10 && <path d={`M${node.x} ${node.y} L${intelligenceNodes[i + 12].x} ${intelligenceNodes[i + 12].y}`} />}
          </g>)}
        </g>
        <g fill="#c6f5ff">{intelligenceNodes.map((node, i) => <circle key={i} cx={node.x} cy={node.y} r={i % 6 === 0 ? 2.4 : 1.1} opacity={i % 4 === 0 ? 1 : .65} />)}</g>
        <g stroke="#d4c2ff" strokeOpacity=".7" strokeWidth="1.5">
          <path d="M252 203c32-22 57-10 57 13s-37 25-35 45 33 23 25 48M302 157c-5 30 28 24 35 44s-18 29-8 49 38 24 24 56M365 147c-17 26 9 33 3 55s-19 23-10 45 17 42 3 81M420 156c-26 20-5 38-18 55s-24 25-12 44 20 34 7 70M477 191c-29-7-42 9-35 27s32 20 24 39-35 15-32 43" />
          <path d="M225 270c25-20 45-5 52 9s27 12 41 2 25-1 35 11M377 287c17-17 30-7 43-13s18-23 42-11 38 3 60-10" />
        </g>
      </g>
      <path d="M223 252C215 224 226 204 249 196C251 169 270 151 298 151C310 130 344 128 364 146C381 128 416 132 427 151C455 146 479 161 483 185C511 190 522 209 517 229C535 243 533 265 521 279C528 301 515 320 493 325C484 343 463 350 444 342C427 356 403 353 386 342C370 355 349 355 333 343C313 353 289 349 276 336C254 338 236 328 233 311C212 301 209 274 223 252Z" stroke="url(#ai-light)" strokeWidth="5" opacity=".55" filter="url(#ai-glow)" />
      <path d="M223 252C215 224 226 204 249 196C251 169 270 151 298 151C310 130 344 128 364 146C381 128 416 132 427 151C455 146 479 161 483 185C511 190 522 209 517 229C535 243 533 265 521 279C528 301 515 320 493 325C484 343 463 350 444 342C427 356 403 353 386 342C370 355 349 355 333 343C313 353 289 349 276 336C254 338 236 328 233 311C212 301 209 274 223 252Z" stroke="url(#ai-light)" strokeWidth="1.5" />
      <g fill="#a9efff">
        <circle cx="260" cy="228" r="3" /><circle cx="324" cy="198" r="2.5" /><circle cx="369" cy="249" r="3.5" /><circle cx="424" cy="205" r="2.5" /><circle cx="472" cy="267" r="3" /><circle cx="320" cy="296" r="2" />
      </g>
      <g stroke="url(#ai-light)" strokeOpacity=".75">
        <path d="m161 464 27-15 27 15-27 16Z" fill="#111b41" /><path d="M161 464v28l27 16v-28m27-16v28l-27 16" />
        <path d="m532 458 23-13 23 13-23 14Z" fill="#1c1541" /><path d="M532 458v24l23 14v-24m23-14v24l-23 14" />
        <path d="m340 498 36-20 36 20-36 21Z" fill="#153e65" /><path d="M340 498v11l36 21 36-21v-11" />
      </g>
    </svg>
  </div>;
}
