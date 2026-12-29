# NexAura Technologies

The homepage's original AI infrastructure illustration is an SVG in `src/components/hero-art.tsx`, with no WebGL requirement.

An English/German Next.js App Router site for an international IT services business. The homepage, six service landing pages, About, Contact and Projects use local structured content when no published CMS content is available. The five example projects are explicitly labelled as concepts, not client work.

## Local development and checks

Use Node.js 22 or later.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` (redirects to `/en`); the German site is at `/de`. Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. For browser checks, run `npx playwright install chromium firefox webkit` and `npm run test:e2e`. The browser tests use Cloudflare's public test site key and do not send enquiries.

To run browser checks against a production build instead of the development server, build with `NEXT_PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA NEXT_PUBLIC_SITE_URL=https://example.com npm run build`, then run `E2E_USE_PRODUCTION=1 npm run test:e2e`. These are test-only values; use real configuration for a separate, authorized integration check.

## Environment and external services

Set these variables in `.env.local` locally and in the appropriate Vercel environment before building:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Confirmed public origin, e.g. `https://example.com`, without a path. Required at build time for canonical links, hreflang, Open Graph URLs and sitemap entries. Until set, these absolute URLs are omitted and the sitemap is empty. |
| `RESEND_API_KEY` | Server-only Resend API key. |
| `RESEND_FROM_EMAIL` | Sender address from a domain verified with Resend. |
| `CONTACT_EMAIL` | Real destination address for enquiries. |
| `NEXT_PUBLIC_BUSINESS_EMAIL` | Optional public-facing business email address shown in the footer; set only to a verified address suitable for publication. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public Cloudflare Turnstile site key. Add the actual website domains to the widget's allowed hostnames. |
| `TURNSTILE_SECRET_KEY` | Server-only matching Turnstile secret. |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Server-only Upstash Redis REST credentials for distributed contact rate limiting. |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` | Sanity project ID and public dataset for Studio and published company/project content. Set both or neither. |

The enquiry form fails closed if any required protection or email service is unconfigured or unavailable. It limits requests to five per ten minutes per Vercel-provided client IP; on other platforms it uses one shared limit rather than trusting a client-supplied IP header. The rate limiter stores its IP-based identifier and request timestamps in Upstash for the rate-limit window; include this processing in the privacy review. A valid Turnstile response is checked server-side before sending. The company notification is sent first; if only the acknowledgement fails, the visitor is told the enquiry was sent but the confirmation could not be sent. Resend acceptance is not a guarantee of final email delivery. No lead database or CRM is configured.

## Content and CMS

The embedded Studio at `/studio` supports bilingual Company/About, Portfolio Project and Service Landing Page documents, reusable localized fields and sections, localized SEO title/description for company and project documents, image uploads and the standard Sanity draft/publish workflow. Projects can be featured and classified as client, internal, concept or experimental prototype. Create a Sanity project and public dataset, configure both public variables, add the Studio origin to the project's CORS settings with credentials enabled, and grant authorized editors access in Sanity. Restrict editorial access using Sanity's roles; the Studio itself is public but edits require Sanity authentication.

Published project documents drive the portfolio, project pages, related-project cards and sitemap; published company documents drive About content. A Service Landing Page document overrides the selected service's detail-page introduction, problems, capabilities, technologies, examples, deliverables, process, benefits and FAQs in both languages; the introduction also supplies its meta description. Service names, URLs, cards and navigation remain code-managed. Use one document per service key; the most recently updated published document is used if duplicates exist. The site validates both languages and rejects malformed published records instead of silently publishing incomplete content. Client projects require the editor's approval checkbox. No project documents means the local labelled concepts are shown; documents classified as client without the approval flag are never shown. The most recently updated published company document is used. Published Sanity reads revalidate approximately every 60 seconds. Drafts are not shown on the public site. Preview/visual editing is not implemented.

Homepage, navigation, service names and cards, industries, blog, testimonials, team members, legal content and global settings are not CMS-managed. `src/lib/content.ts`, `src/lib/industries.ts` and `src/lib/service-details.ts` remain the source of truth or fallback for those areas. `src/lib/insights.ts` remains an unused experimental query; no blog or case-study routes exist. Additional schemas, publishing integration and preview are still required for complete content management. Industry pages describe potential applications, not verified industry experience. `/portfolio` and localized portfolio aliases redirect to the existing canonical project routes.

`src/lib/leads.ts` defines a future CRM adapter contract and the requested stages; it is not connected to the enquiry route and does not store or update leads. Select a CRM and data processing agreement before integration. Agree retention and deletion periods with legal counsel and implement deletion in the CRM and email systems; do not use the temporary rate-limit store as a lead database.

## SEO and launch

When `NEXT_PUBLIC_SITE_URL` is set at build time, localized pages emit canonical, English/German hreflang, Open Graph and Twitter metadata. `/robots.txt` and `/sitemap.xml` are generated by Next.js. Organization and service JSON-LD contain no invented address, credentials or social profiles.

Before launch, confirm the production domain, review all English/German copy and capability claims, configure and test real Turnstile, Upstash and Resend credentials, and add verified company contact details. The linked imprint and privacy pages are incomplete, noindex drafts, not legally sufficient notices. Obtain legal review and replace them with verified disclosures covering enquiry data, retention, providers, international transfers, Cloudflare Turnstile and Google Fonts. The form consent checkbox is not a substitute for that review or a complete GDPR compliance solution. Vercel Analytics is no longer loaded even if the old `NEXT_PUBLIC_ENABLE_ANALYTICS` variable is set. No analytics, conversion events or cookie-preference mechanism are implemented; the cookie settings page is informational only while optional tracking remains disabled. Add and legally review consent and withdrawal before enabling non-essential tracking. Google Fonts and Turnstile can make external requests independently of analytics and require privacy review.

## Deployment

Connect the repository to Vercel, configure the environment variables for the target environment, and verify a preview deployment before promoting a reviewed commit. Configure the verified domain and Cloudflare DNS/WAF separately, including Turnstile allowed hostnames and Vercel domain verification. Rebuild whenever public build-time variables change. No production deployment is performed by this repository's local commands.
