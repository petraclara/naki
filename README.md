# NAKI Website

Public-facing website for **NAKI** — digital solutions for growing businesses in Kenya.

**Positioning:** Take Your Business Digital.  
**Journey:** Get Online → Go Digital → Grow With Data  
**Primary conversion:** Free Digital Checkup

---

## 1. NAKI overview

NAKI helps small and growing businesses:

- Build a professional online presence
- Digitize paperwork and manual processes
- Turn business data into clearer decisions

The site is outcome-focused (business language), not a technology portfolio.

---

## 2. Website purpose

This site helps prospective customers:

1. Understand what NAKI does within seconds
2. Recognize problems in their own business
3. Trust NAKI through clear services and concept work
4. See examples of work
5. Book a Free Digital Checkup
6. Contact NAKI via WhatsApp, email, phone, or form
7. Find NAKI through search engines over time

---

## 3. Target customers

Primarily small and growing businesses that:

- Have little or weak online presence
- Rely heavily on WhatsApp / Instagram / Facebook
- Struggle to appear in search results
- Still use paper forms and scattered records
- Collect data but don’t use it for decisions

Examples: restaurants, salons, clinics, hotels, tour operators, retail, professional services, training centres, schools, property businesses, NGOs, and growing SMEs.

---

## 4. Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Fonts | `next/font` — Fraunces + Manrope |
| Images | `next/image` where used |
| Components | Server Components by default; Client Components for forms/nav/analytics |
| Deploy target | Vercel |

No CMS and no database in V1.

---

## 5. Architecture

```text
src/
  app/                 # Routes, API handlers, sitemap, robots, OG image
  components/
    layout/            # Header, footer, mobile nav, CTA bar
    home/              # Homepage sections
    services/          # Service cards
    portfolio/         # Work listing + detail
    forms/             # Contact + Digital Checkup forms
    seo/               # JSON-LD helpers
    analytics/         # GA4 loader + event trackers
    ui/                # Buttons, container, WhatsApp helpers
  config/              # Business details, navigation, site defaults
  data/                # Services, projects, problems, checkup content
  lib/                 # SEO, WhatsApp, forms, validation, analytics
  styles/globals.css   # Design tokens
public/images/         # Portfolio / OG assets (as needed)
```

**Single source of truth for business details:** `src/config/business.ts`  
**Services:** `src/data/services.ts`  
**Portfolio:** `src/data/projects.ts`

### Main routes

| Path | Purpose |
| --- | --- |
| `/` | Homepage |
| `/services` | Service packages |
| `/digital-checkup` | Free Digital Checkup + lead form |
| `/work` | Portfolio listing |
| `/work/[slug]` | Project detail |
| `/about` | About NAKI |
| `/contact` | Contact form + channels |
| `/insights` | Future content hub (stub) |
| `/privacy`, `/terms` | Legal placeholders |
| `/sitemap.xml`, `/robots.txt` | Technical SEO |

---

## 6. Local development

### Requirements

- Node.js 20+ recommended
- npm

### Setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

```bash
npm run dev         # Development server
npm run build       # Production build
npm run start       # Serve production build
npm run lint        # ESLint
npm run typecheck   # TypeScript (tsc --noEmit)
```

---

## 7. Environment variables

Copy `.env.example` → `.env.local`.

### Public (`NEXT_PUBLIC_*` — safe for the browser)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (no trailing slash). **Required in production.** |
| `NEXT_PUBLIC_BUSINESS_EMAIL` | Public email |
| `NEXT_PUBLIC_BUSINESS_PHONE` | Optional phone (digits, no `+`) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number (e.g. `2547XXXXXXXX`) |
| `NEXT_PUBLIC_*_URL` socials | Optional LinkedIn / Facebook / Instagram / X |
| `NEXT_PUBLIC_SAVANNA_TABLE_DEMO_URL` | Optional live demo link for Savanna Table |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional GA4 Measurement ID (`G-XXXXXXXX`) |

### Server-only (never expose to the browser)

| Variable | Purpose |
| --- | --- |
| `CONTACT_FORM_WEBHOOK_URL` | Preferred lead delivery (Make / n8n / Formspree / Zapier) |
| `RESEND_API_KEY` | Alternative email delivery via Resend |
| `RESEND_FROM_EMAIL` | Verified Resend from address |
| `CONTACT_TO_EMAIL` | Inbox that receives enquiries |

**Production requirement:** configure **at least one** of `CONTACT_FORM_WEBHOOK_URL` or `RESEND_API_KEY`.  
In local development, leads are logged to the server console if neither is set.

Defaults also live in `src/config/business.ts` so the site runs before env is fully configured.

---

## 8. Deployment (Vercel)

1. Push this repository to GitHub / GitLab / Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Set environment variables (especially `NEXT_PUBLIC_SITE_URL` and a form delivery method).
4. Deploy.

Recommended production values:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_WHATSAPP_NUMBER=2547XXXXXXXX
NEXT_PUBLIC_BUSINESS_EMAIL=hello@your-domain.com
CONTACT_FORM_WEBHOOK_URL=...   # or RESEND_API_KEY=...
```

After DNS is live, confirm:

- Homepage loads
- `/sitemap.xml` and `/robots.txt` resolve
- Contact + Digital Checkup forms deliver
- WhatsApp links open with the correct number

---

## 9. SEO implementation

Already included:

- Per-page Metadata API (title, description, canonical, Open Graph, Twitter)
- `sitemap.ts` → `/sitemap.xml`
- `robots.ts` → `/robots.txt`
- JSON-LD: `ProfessionalService`, `WebSite`, `OfferCatalog`
- Breadcrumb JSON-LD on project pages
- Generated Open Graph image (`/opengraph-image`)
- Semantic HTML, internal linking, mobile-first layout

No invented street address is published. Local SEO uses country-level service area (Kenya).

Technical SEO alone does not guarantee rankings — it prepares the site for Search Console and ongoing content/work.

---

## 10. Google Search Console setup

1. Deploy the site on your production domain.
2. Open [Google Search Console](https://search.google.com/search-console).
3. Add a **URL prefix** or **Domain** property for your site.
4. Verify ownership (DNS record recommended for domain properties).
5. Submit `https://your-domain.com/sitemap.xml`.
6. Monitor Coverage / Indexing and fix any reported issues.

Optional: use the URL Inspection tool on `/`, `/services`, and `/digital-checkup`.

---

## 11. Google Analytics setup

1. Create a GA4 property in [Google Analytics](https://analytics.google.com).
2. Copy the Measurement ID (`G-XXXXXXXX`).
3. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` in Vercel (and locally if desired).
4. Redeploy.

When set, the site loads gtag and tracks:

- `page_view`
- `digital_checkup_click`
- `digital_checkup_submit`
- `whatsapp_click`
- `contact_submit`
- `service_view`
- `portfolio_view`

Helpers live in `src/lib/analytics.ts`. No analytics package dependency is required.

---

## 12. Adding portfolio projects

1. Edit `src/data/projects.ts`.
2. Add a project with:
   - `slug`, `title`, `summary`
   - `conceptLabel: "NAKI Concept Project"` (or update labels carefully for real clients later)
   - `services`, `challenge`, `solution`
   - `transformation.before` / `transformation.after`
   - `result`
3. Optionally set `featured: true` for homepage.
4. For demo URLs, add a key under `business.portfolio` in `src/config/business.ts` and reference it via `demoUrlKey` — do not hardcode URLs in components.
5. Add images under `public/images/portfolio/` if needed, then wire with `next/image`.

Routes are generated automatically from `generateStaticParams`.

---

## 13. Updating business information

Edit **`src/config/business.ts`** and/or env vars:

- Name, tagline, positioning
- Email, phone, WhatsApp
- Service area
- Social profiles
- Portfolio demo URLs

Navigation labels/links: `src/config/navigation.ts`  
SEO defaults: `src/config/site.ts`

Avoid scattering contact details across components.

---

## 14. Updating services / prices

Edit **`src/data/services.ts`**:

- Package name, journey stage, best-for copy
- Deliverables list
- Starting price label + note
- Optional before/after examples (used by Go Digital)

Homepage preview flags use `homepagePreview: true`.  
Featured Free Digital Checkup uses `featured: true`.

Remember: prices are guides. Keep the “final pricing depends on scope” note intact.

---

## 15. Future improvements

Planned / easy next steps (not in V1):

- Automated NAKI Digital Score engine (lead payload already reserves `score` + `recommendations`)
- Real client case studies and testimonials (component room exists; do not invent them)
- Publish useful articles under `/insights` (stub + topic list ready — no filler posts)
- Custom OG images per page
- Full Privacy Policy / Terms after legal review
- Richer analytics dashboards / conversion funnels
- Optional CMS if content volume grows

---

## Forms behaviour (V1)

| Form | Endpoint | Outcome |
| --- | --- | --- |
| Digital Checkup | `POST /api/digital-checkup` | Manual follow-up lead |
| Contact | `POST /api/contact` | Enquiry lead |

Both include validation, success/error UI, and a honeypot field.  
“Not Sure” on the contact form nudges users toward the Free Digital Checkup.

---

## Definition of Done (V1) — checklist

- [x] Visitor understands NAKI within seconds
- [x] Services clear for non-technical owners
- [x] Free Digital Checkup prominent
- [x] Portfolio shows 2 concept projects (labeled)
- [x] WhatsApp works from config
- [x] Contact + checkup forms work (with delivery configured)
- [x] Mobile responsive + performance-minded
- [x] Metadata, sitemap, robots, structured data
- [x] Clean URLs
- [x] Accessibility basics
- [x] No fake testimonials/results
- [x] Lint, TypeScript, production build pass
- [x] Ready for Vercel deployment

---

## License / ownership

Private business website for NAKI. Update this section if you publish the repo under a specific license.
