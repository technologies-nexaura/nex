# NexAura Technologies

A responsive Next.js App Router site with English and German home, services, about and contact pages. Each service has a localized landing page. Content and translations are initial editorial copy and should be reviewed before publication.

## Frontend system

Shared colors, spacing, typography, and effects are defined as CSS variables in `src/app/globals.css` and exposed to Tailwind in `tailwind.config.ts`. Reusable navigation, logo, buttons, section headings, service cards, enquiry form, and contact banners live in `src/components`. The navigation adapts at the tablet breakpoint and supports keyboard dismissal; the animated hero and scroll reveals honor reduced-motion preferences. Content stays visible when JavaScript or intersection observers are unavailable.

## Run locally

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000), which redirects to `/en`. The German site is available at `/de`. Run `npm run build` for a production build and `npm run serve` to serve it.

## Configuration

Copy `.env.example` to `.env.local`. Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL` (a verified Resend sender) and `CONTACT_EMAIL` to enable enquiry notifications. Without them the form reports that it is not configured. No client acknowledgement, CRM storage, rate limiting or Turnstile protection is implemented yet; do not treat the form as launch-ready.

Vercel Analytics is disabled by default. Set `NEXT_PUBLIC_ENABLE_ANALYTICS=true` to enable it after reviewing applicable privacy and consent requirements.

The previous Sanity insights query remains in `src/lib/insights.ts`, but the new pages currently use local content. A full Sanity Studio, schemas, multilingual content, drafts, visual editing and publishing workflow are planned, not implemented. Similarly, project/case-study pages, industries, blog, legal pages, sitemap, consent management, CI and production deployment remain future work.

Before launch, supply a confirmed domain, company details and legally reviewed Impressum/privacy content; review translations and vendor data-processing arrangements. Configure Vercel and Cloudflare separately. Do not publish placeholder copy as verified business claims.
