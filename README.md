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
| `BUSINESS_LEGAL_NAME`, `BUSINESS_REGISTERED_ADDRESS` | Verified legal name and registered address, for the draft legal notice. The address also appears in Organization structured data. |
| `BUSINESS_PHONE`, `BUSINESS_REGISTRATION`, `BUSINESS_VAT_ID` | Verified public phone, applicable registration details and VAT ID for the draft legal notice; phone is also shown in the footer and Contact page. |
| `BUSINESS_LINKEDIN_URL`, `BUSINESS_GITHUB_URL` | Verified official HTTPS profile URLs, shown in the footer and Organization structured data. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public Cloudflare Turnstile site key. Add the actual website domains to the widget's allowed hostnames. |
| `TURNSTILE_SECRET_KEY` | Server-only matching Turnstile secret. |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Server-only Upstash Redis REST credentials for distributed contact rate limiting. |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` | Sanity project ID and public dataset for Studio and published company/project content. Set both or neither. |

All business values are optional public information, not secrets. Set only verified details intended for publication; `src/lib/company.ts` validates and centralizes them, and invalid values are omitted with a configuration error in server logs. Rebuild after changing values used in static pages. Legal and privacy notices remain incomplete drafts even when values are supplied.

The enquiry form fails closed if any required protection or email service is unconfigured or unavailable. It limits requests to five per ten minutes per Vercel-provided client IP; on other platforms it uses one shared limit rather than trusting a client-supplied IP header. The rate limiter stores its IP-based identifier and request timestamps in Upstash for the rate-limit window; include this processing in the privacy review. A valid Turnstile response is checked server-side before sending. The company notification includes the checked consent wording, language, version and server timestamp, retained only with the enquiry email; update the version in `src/lib/contact.ts` whenever the wording changes. This is not a complete consent management or audit system and requires legal review and a mailbox retention policy. The company notification is submitted first; if only the acknowledgement fails, the visitor is told that the enquiry was accepted for delivery but the acknowledgement could not be confirmed. Resend acceptance is not a guarantee of final email delivery. A network failure can leave acceptance unknown; check the provider before retrying to avoid duplicate enquiries. No lead database or CRM is configured.

## Content and CMS

The embedded Studio at `/studio` supports bilingual Company/About, Portfolio Project and Service Landing Page documents, reusable localized fields and sections, localized SEO title/description for company and project documents, image uploads and the standard Sanity draft/publish workflow. Projects can be featured and classified as client, internal, concept or experimental prototype. Create a Sanity project and public dataset, configure both public variables, add the Studio origin to the project's CORS settings with credentials enabled, and grant authorized editors access in Sanity. Restrict editorial access using Sanity's roles; the Studio itself is public but edits require Sanity authentication.

Published project documents drive the portfolio, project pages, related-project cards and sitemap; published company documents drive About content. The project schema also provides optional bilingual architecture, feature and application fields for a reusable case-study-style project detail; use verified information and approval for actual client work. A Service Landing Page document overrides the selected service's detail-page introduction, problems, capabilities, technologies, examples, deliverables, process, benefits and FAQs in both languages; the introduction also supplies its meta description. Service names, URLs, cards and navigation remain code-managed. Use one document per service key; the most recently updated published document is used if duplicates exist. The site validates both languages and rejects malformed published records instead of silently publishing incomplete content. Client projects require the editor's approval checkbox. No project documents means the local labelled concepts are shown; documents classified as client without the approval flag are never shown. The most recently updated published company document is used. Published Sanity reads revalidate approximately every 60 seconds. Drafts are not shown on the public site. Preview/visual editing is not implemented.

Homepage, navigation, service names and cards, industries, blog, testimonials, team members, legal content and global settings are not CMS-managed. `src/lib/content.ts`, `src/lib/industries.ts` and `src/lib/service-details.ts` remain the source of truth or fallback for those areas. `src/lib/insights.ts` remains an unused experimental query; no blog or case-study routes exist. Additional schemas, publishing integration and preview are still required for complete content management. Industry pages describe potential applications, not verified industry experience. `/portfolio` and localized portfolio aliases redirect to the existing canonical project routes.

Published Sanity content can override local service and project descriptions and technology tags. Editors must review both languages and avoid adding unverified named technologies, partnerships, certifications, experience or results; the CMS does not automatically verify these claims.

`src/lib/leads.ts` defines a future CRM adapter contract and the requested stages; it is not connected to the enquiry route and does not store or update leads. Select a CRM and data processing agreement before integration. Agree retention and deletion periods with legal counsel and implement deletion in the CRM and email systems; do not use the temporary rate-limit store as a lead database.

## SEO and launch

When `NEXT_PUBLIC_SITE_URL` is set at build time, localized pages emit canonical, English/German hreflang, Open Graph and Twitter metadata. `/robots.txt` and `/sitemap.xml` are generated by Next.js. Organization and service JSON-LD contain no invented address, credentials or social profiles.

Before launch, confirm the production domain, review all English/German copy and capability claims, configure and test real Turnstile, Upstash and Resend credentials, and add verified company contact details. The linked imprint and privacy pages are incomplete, noindex drafts, not legally sufficient notices. Obtain legal review and replace them with verified disclosures covering enquiry data, retention, providers, international transfers, Cloudflare Turnstile and Google Fonts. The form consent checkbox is not a substitute for that review or a complete GDPR compliance solution. Vercel Analytics is no longer loaded even if the old `NEXT_PUBLIC_ENABLE_ANALYTICS` variable is set. No analytics, conversion events or cookie-preference mechanism are implemented; the cookie settings page is informational only while optional tracking remains disabled. Add and legally review consent and withdrawal before enabling non-essential tracking. Google Fonts and Turnstile can make external requests independently of analytics and require privacy review.

## Deployment

Connect the repository to Vercel, configure the environment variables for the target environment, and verify a preview deployment before promoting a reviewed commit. Configure the verified domain and Cloudflare DNS/WAF separately, including Turnstile allowed hostnames and Vercel domain verification. Rebuild whenever public build-time variables change. No production deployment is performed by this repository's local commands.

### GDPR implementation checklist — legal review required

- Identify the controller and contact details, applicable legal bases, recipients, user rights and complaint authority in both languages.
- Document contact form fields, consent wording and submission processing; determine whether consent is the appropriate legal basis with counsel.
- Review Vercel hosting, Cloudflare Turnstile, Upstash rate limiting, Resend, Google Fonts and Sanity against actual configuration. Record purposes, data flows, processor agreements, international transfers and safeguards.
- Decide and implement retention and deletion procedures for enquiries, mailboxes, provider logs and any future CRM. The rate-limit window is not a lead-retention policy.
- Complete and review the imprint and privacy notice before publication; remove draft/noindex status only after authorized review.
- Analytics and lead-source tracking remain disabled. Before adding any optional tracker, select a provider, obtain legal review, implement prior opt-in and withdrawal, and test that no optional requests or events occur before consent or after withdrawal.

### Deployment checklist

1. Confirm the production domain and configure `NEXT_PUBLIC_SITE_URL` in the Vercel target environment before building; check canonical URLs, hreflang, robots and a non-empty sitemap on a preview.
2. Verify the sending domain and DNS records in Resend, set `RESEND_API_KEY`, `RESEND_FROM_EMAIL` and `CONTACT_EMAIL`, and confirm access to the receiving mailbox. Keep the API key server-only.
3. Configure Cloudflare Turnstile with the actual preview/production hostnames and set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`; provision Upstash and set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.
4. Configure the Sanity project, dataset, CORS origins and editor access if CMS publishing is required; verify a bilingual draft and a published update in an authorized preview. Public draft preview is not implemented.
5. Supply verified business details, complete legal review and check that providers, retention and any future consent implementation match the notices.
6. With permission, submit a real test enquiry from an accessible mailbox; confirm the admin message and acknowledgement in both mailboxes and inspect Resend delivery events. Exercise invalid input, rate limiting, Turnstile failure and provider failure in a safe test environment.
7. Check localized routes, language switching, SEO metadata, links, images, mobile/tablet/desktop layouts, accessibility and performance on the preview; approve deployment separately. Do not enable analytics until its consent controls are implemented and reviewed.
