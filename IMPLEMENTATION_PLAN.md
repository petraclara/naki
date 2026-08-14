# NAKI Website — Implementation Plan

**Status:** ✅ V1 complete — ready for Vercel deployment  
**Date:** 12 August 2026  
**Scope:** Public-facing V1 website for NAKI digital solutions business  
**Stack confirmed:** Next.js 16.3 · React 19 · TypeScript · Tailwind CSS 4

---

## 1. Repository findings

| Check | Result |
| --- | --- |
| Existing Next.js app | **Yes** — scaffolded in Phase 1 (Next.js 16.3) |
| Git repository | **Yes** — initialized by create-next-app |
| Existing code to preserve | Phase 1 foundation |
| Approach | **Greenfield** Next.js App Router project |

No overwrite risk. Phase 1 foundation is in place.

---

## 2. Product goals (V1)

A visitor should:

1. Understand what NAKI does within seconds.
2. Recognize their own business problems.
3. Trust NAKI through clear services, process, and concept portfolio work.
4. See examples of work (marked as concept projects).
5. Book a Free Digital Checkup.
6. Contact via WhatsApp, phone, email, or form.
7. Find NAKI via a strong technical SEO foundation.

**Primary conversion:** Free Digital Checkup  
**Secondary conversion:** Contact NAKI (especially WhatsApp)

---

## 3. Information architecture

### Public routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage — positioning, problems, services preview, how we work, CTAs |
| `/services` | Full service packages + pricing guidance |
| `/digital-checkup` | Free Digital Checkup explanation + lead form |
| `/work` | Portfolio / concept projects |
| `/work/[slug]` | Individual project detail (Challenge → Solution → Transformation → Result) |
| `/about` | Short About + principles |
| `/contact` | Contact form + WhatsApp / email / phone |
| `/privacy` | Placeholder Privacy Policy |
| `/terms` | Placeholder Terms |
| `/insights` | **Stub only** — future SEO content hub (not populated with posts in V1) |

### Navigation

- Home
- Services
- Our Work
- About
- Digital Checkup
- Contact
- Primary nav CTA: **Free Digital Checkup**

### Homepage section order

1. Hero — Take Your Business Digital
2. Problem recognition — Is your business still working the hard way?
3. Services overview (journey: Get Online → Go Digital → Grow With Data)
4. How NAKI Works (4 steps)
5. Featured work (2 concept projects)
6. About teaser + principles
7. Final CTA — Free Digital Checkup + WhatsApp

### Future (not built in V1)

- Automated Digital Score engine
- CMS / blog posts under `/insights`
- Real testimonials (component ready, empty state)
- Google Analytics / Search Console wiring (prepared + documented)

---

## 4. Proposed architecture

```text
src/
  app/
    layout.tsx                 # Root layout, fonts, global metadata, JSON-LD
    page.tsx                   # Homepage
    services/page.tsx
    digital-checkup/page.tsx
    work/
      page.tsx
      [slug]/page.tsx
    about/page.tsx
    contact/page.tsx
    insights/page.tsx          # Stub / coming soon
    privacy/page.tsx
    terms/page.tsx
    api/
      contact/route.ts         # Contact form handler
      digital-checkup/route.ts # Checkup lead handler
    sitemap.ts
    robots.ts
    opengraph-image.tsx        # Optional default OG image
    not-found.tsx
  components/
    layout/
      Header.tsx
      Footer.tsx
      MobileNav.tsx
      MobileCtaBar.tsx         # Subtle sticky checkup / WhatsApp CTA
      Container.tsx
    home/
      Hero.tsx
      ProblemSection.tsx
      ServicesPreview.tsx
      HowItWorks.tsx
      FeaturedWork.tsx
      FinalCta.tsx
    services/
      ServiceCard.tsx
      ServiceList.tsx
      PricingNote.tsx
    portfolio/
      ProjectCard.tsx
      ProjectDetail.tsx
      BeforeAfter.tsx
    forms/
      ContactForm.tsx          # Client
      DigitalCheckupForm.tsx   # Client
      FormField.tsx
      FormStatus.tsx
    seo/
      JsonLd.tsx
      PageJsonLd.tsx
    ui/
      Button.tsx
      SectionHeading.tsx
      Badge.tsx
      WhatsAppButton.tsx
      CtaGroup.tsx
    testimonials/
      TestimonialSection.tsx   # Ready later; hidden/empty in V1
  config/
    business.ts                # Single source of truth for business details
    navigation.ts
    site.ts                    # URLs, SEO defaults
  data/
    services.ts
    projects.ts
    problems.ts
    process-steps.ts
  lib/
    seo.ts                     # Metadata helpers
    whatsapp.ts                # Prefill message builders
    analytics.ts               # Event helpers (no-op / GA-ready)
    validation.ts              # Shared form validation
    utils.ts
  styles/
    globals.css
public/
  images/
    portfolio/
    og/
  favicon.ico / icons
```

### Central configuration (`src/config/business.ts`)

Will hold:

- Business name, tagline, positioning
- Website URL (`NEXT_PUBLIC_SITE_URL`)
- Email, phone, WhatsApp number
- Service area (e.g. Kenya / remote-friendly)
- Social profiles (optional)
- Portfolio demo URLs (e.g. Savanna Table)
- Default SEO title/description templates

**No hardcoded WhatsApp numbers or demo URLs in components.**

### Data layer

- `services.ts` — packages, deliverables, pricing ranges, CTAs
- `projects.ts` — concept projects with Challenge → Solution → Transformation → Result
- `problems.ts` — homepage problem list
- `process-steps.ts` — Understand / Identify / Build / Improve

### Forms (V1)

- Client forms with validation + success/error states
- API routes accept POST JSON
- Delivery options via env:
  - `CONTACT_FORM_WEBHOOK_URL` (optional — Resend/Formspree/Make/n8n)
  - Or email via Resend if `RESEND_API_KEY` set
  - Fallback: log lead server-side in development; return clear success messaging in production only when a delivery method is configured
- Honeypot field for basic spam resistance
- Architecture leaves room for later Digital Score automation

### Analytics readiness (`lib/analytics.ts`)

Event names prepared:

- `digital_checkup_click`
- `digital_checkup_submit`
- `whatsapp_click`
- `contact_submit`
- `service_view`
- `portfolio_view`

Google Analytics 4 connected later via `NEXT_PUBLIC_GA_MEASUREMENT_ID` (documented in README).

---

## 5. Design direction

**Feel:** Modern, simple, professional, African, trustworthy, approachable, business-focused.

**Avoid:** Crypto/AI SaaS look, purple-indigo gradients, cream+terracotta clichés, glassmorphism, heavy motion, fake social proof.

**Proposed visual system:**

| Token | Direction |
| --- | --- |
| Primary | Deep earth green / forest (trust, growth, Kenya-adjacent without pattern kitsch) |
| Accent | Warm amber / terracotta-adjacent used sparingly for CTAs only |
| Neutrals | Warm off-white / charcoal (not pure stark SaaS white/black) |
| Typography | Distinct display + readable body via `next/font` (not Inter/Roboto/Arial) |
| Layout | Generous whitespace, clear hierarchy, service cards where interactive/scannable |
| Motion | 2–3 subtle interactions (focus, hover, section reveal) — no constant animation |

Exact CSS variables set in Phase 1 (`src/styles/globals.css`): `--naki-green`, `--naki-amber`, warm neutrals. Fonts: Fraunces (display) + Manrope (body).

---

## 6. SEO foundation

- Next.js Metadata API per page (title, description, canonical, OG, Twitter)
- `sitemap.ts` + `robots.ts`
- JSON-LD: `ProfessionalService` (+ WebSite / Service where useful)
- Semantic HTML, heading hierarchy, internal links
- No invented street address
- `/insights` reserved for future content strategy
- README docs for Search Console + GA setup

---

## 7. Phased implementation

### Phase 1 — Project setup & foundation ✅ COMPLETE

**Goal:** Scaffold Next.js app, Tailwind, fonts, global styles, central config.

**Files created/updated:**
- `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`
- `src/app/layout.tsx`, `src/app/page.tsx` (placeholder)
- `src/styles/globals.css`
- `src/config/business.ts`, `site.ts`, `navigation.ts`
- `src/lib/utils.ts`, `seo.ts`, `whatsapp.ts`, `analytics.ts`
- `.env.example`, `.env.local` (local), `.gitignore`
- `public/images/portfolio/`, `public/images/og/`

**Acceptance criteria:**
- [x] Next.js 16.3 + TS + Tailwind 4 running
- [x] `business.ts` is single source for contact/WhatsApp/URLs
- [x] Global design tokens + fonts in place (Fraunces + Manrope)
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass

**Notes:**
- Contact details use placeholders (`hello@naki.co.ke`, WhatsApp `254700000000`) — replace via env / `business.ts`
- OG image asset deferred to Phase 8 (path reserved)
- Stopped before Phase 2 per process rules

---

### Phase 2 — Layout & shared UI ✅ COMPLETE

**Goal:** Header, footer, mobile nav, shared UI primitives, WhatsApp helpers.

**Files created/updated:**
- `src/components/ui/Container.tsx`, `Button.tsx`, `Badge.tsx`, `SectionHeading.tsx`
- `src/components/ui/WhatsAppButton.tsx`, `TrackedLinkButton.tsx`, `CtaGroup.tsx`
- `src/components/layout/Header.tsx`, `MobileNav.tsx`, `Footer.tsx`, `MobileCtaBar.tsx`, `SiteShell.tsx`
- `src/app/layout.tsx`, `src/app/page.tsx` (placeholder with CTAs)

**Acceptance criteria:**
- [x] All primary nav links present
- [x] Free Digital Checkup as primary nav CTA
- [x] Footer with statement, nav, contact, legal placeholders
- [x] WhatsApp links use config + prefill messages
- [x] Keyboard-accessible mobile nav (Escape, focus styles, skip link)
- [x] Subtle mobile CTA bar (hidden on checkup/contact routes)
- [x] `typecheck`, `lint`, and `build` pass

**Notes:**
- Route pages beyond `/` are not created yet (Phase 3+); nav links will 404 until those phases
- Stopped before Phase 3 per process rules

---

### Phase 3 — Homepage ✅ COMPLETE

**Goal:** Full homepage journey from hero → problem → services → process → work → CTA.

**Files created/updated:**
- `src/app/page.tsx`
- `src/components/home/Hero.tsx`, `ProblemSection.tsx`, `ServicesPreview.tsx`
- `src/components/home/HowItWorks.tsx`, `FeaturedWork.tsx`, `AboutTeaser.tsx`, `FinalCta.tsx`
- `src/data/problems.ts`, `process-steps.ts`, `principles.ts`, `services.ts`, `projects.ts`
- `src/styles/globals.css` (subtle fade-up + reduced-motion)

**Acceptance criteria:**
- [x] Hero copy matches brief (brand, headline, CTAs, trust line)
- [x] Problem section uses relatable business language
- [x] Services preview follows Get Online → Go Digital → Grow With Data
- [x] How NAKI Works (4 steps) + checkup connection
- [x] Featured concept projects (labeled)
- [x] Clear primary/secondary CTAs without overload
- [x] `typecheck`, `lint`, and `build` pass

**Notes:**
- Full `services.ts` / `projects.ts` data prepared for reuse in Phases 4 and 6
- Links to `/services`, `/work`, `/work/[slug]`, `/about`, `/digital-checkup` still await those pages
- Stopped before Phase 4 per process rules

---

### Phase 4 — Services ✅ COMPLETE

**Goal:** Full `/services` page for all packages.

**Files created/updated:**
- `src/app/services/page.tsx`
- `src/components/services/ServiceCard.tsx`, `ServiceList.tsx`, `PricingNote.tsx`
- Reuses `src/data/services.ts`

**Acceptance criteria:**
- [x] Free Digital Checkup prominent (featured first + amber treatment)
- [x] Get Online, Get Found, Go Digital, Know Your Numbers, Digital Transformation
- [x] Outcome-focused copy; pricing as starting ranges with scope note
- [x] Go Digital before/after examples included
- [x] CTA toward Free Digital Checkup / Contact
- [x] `typecheck`, `lint`, and `build` pass

**Notes:**
- Jump links to `#service-id` anchors included
- Stopped before Phase 5 per process rules

---

### Phase 5 — Free Digital Checkup ✅ COMPLETE

**Goal:** `/digital-checkup` page + lead form (manual follow-up V1).

**Files created/updated:**
- `src/app/digital-checkup/page.tsx`
- `src/app/api/digital-checkup/route.ts`
- `src/components/forms/DigitalCheckupForm.tsx`, `FormField.tsx`, `FormStatus.tsx`
- `src/data/digital-checkup.ts`
- `src/lib/validation.ts`, `src/lib/forms.ts`

**Acceptance criteria:**
- [x] Explains evaluation areas + NAKI Digital Score (out of 100)
- [x] Form fields per brief (business, contact, phone, email, type, website, challenge, preferred contact)
- [x] Validation, success, error, honeypot
- [x] Architected for future automated scoring (`score` / `recommendations` on lead type)
- [x] Primary CTA: Start My Free Digital Checkup
- [x] `typecheck`, `lint`, and `build` pass

**Notes:**
- Delivery via `CONTACT_FORM_WEBHOOK_URL` or Resend; development logs leads when unset
- Production without a delivery method returns a friendly 503
- Stopped before Phase 6 per process rules

---

### Phase 6 — Portfolio / Our Work ✅ COMPLETE

**Goal:** `/work` listing + project detail pages for 2 concept projects.

**Files created/updated:**
- `src/app/work/page.tsx`
- `src/app/work/[slug]/page.tsx`
- `src/components/portfolio/ProjectCard.tsx`, `ProjectDetail.tsx`, `BeforeAfter.tsx`
- Reuses `src/data/projects.ts` + `business.portfolio` demo URL config

**Acceptance criteria:**
- [x] Paper-to-Digital concept project
- [x] Savanna Table concept project
- [x] Challenge → Solution → Transformation → Result structure
- [x] Clearly labeled **NAKI Concept Project**
- [x] Demo URL from config (not hardcoded); placeholder message when unset
- [x] No fake results/testimonials
- [x] `typecheck`, `lint`, and `build` pass

**Notes:**
- Routes: `/work/paper-to-digital-insights`, `/work/savanna-table`
- Set `NEXT_PUBLIC_SAVANNA_TABLE_DEMO_URL` when the live demo is ready
- Stopped before Phase 7 per process rules

---

### Phase 7 — About & Contact ✅ COMPLETE

**Goal:** `/about`, `/contact`, privacy/terms placeholders, `/insights` stub.

**Files created/updated:**
- `src/app/about/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`
- `src/app/insights/page.tsx`
- `src/app/not-found.tsx`
- `src/app/api/contact/route.ts`
- `src/components/forms/ContactForm.tsx`
- `src/data/contact.ts`, `src/data/insights.ts`
- `src/lib/validation.ts` (contact validation)

**Acceptance criteria:**
- [x] About: mission + Simple / Practical / Measurable / Built Around You
- [x] Contact: form + WhatsApp + email + phone when configured
- [x] Service interest options include Not Sure → checkup nudge
- [x] Legal placeholders present
- [x] Insights stub ready for future articles
- [x] `typecheck`, `lint`, and `build` pass

**Notes:**
- Stopped before Phase 8 per process rules

---

### Phase 8 — SEO ✅ COMPLETE

**Goal:** Metadata, sitemap, robots, structured data, internal linking polish.

**Files created/updated:**
- `src/app/sitemap.ts`, `src/app/robots.ts`
- `src/app/opengraph-image.tsx`
- `src/components/seo/JsonLd.tsx`, `SiteJsonLd.tsx`, `BreadcrumbJsonLd.tsx`
- `src/lib/seo.ts` (Organization, WebSite, OfferCatalog helpers)
- `src/app/layout.tsx`, `src/app/work/[slug]/page.tsx`
- `src/config/site.ts` (OG path → `/opengraph-image`)
- `next.config.ts` (turbopack root)

**Acceptance criteria:**
- [x] Unique title/description/canonical/OG per important page
- [x] `/sitemap.xml` and `/robots.txt` work
- [x] ProfessionalService JSON-LD from config (no fake street address)
- [x] WebSite + OfferCatalog structured data
- [x] Natural keyword usage (no stuffing)
- [x] `typecheck`, `lint`, and `build` pass

**Notes:**
- Set `NEXT_PUBLIC_SITE_URL` in production for correct canonicals/sitemap
- Stopped before Phase 9 per process rules

---

### Phase 9 — Forms, WhatsApp & analytics readiness ✅ COMPLETE

**Goal:** Harden form delivery, WhatsApp coverage, analytics event hooks.

**Files created/updated:**
- `src/components/analytics/GoogleAnalytics.tsx`, `AnalyticsProvider.tsx`, `AnalyticsRouteTracker.tsx`, `TrackView.tsx`
- `src/components/ui/WhatsAppTextLink.tsx`
- `src/lib/analytics.ts`, `src/lib/forms.ts`, `src/lib/request.ts`
- `src/app/api/contact/route.ts`, `src/app/api/digital-checkup/route.ts`
- `src/app/layout.tsx`, services/work/contact pages, Footer, CtaGroup
- `.env.example` (expanded docs)

**Acceptance criteria:**
- [x] Forms hardened (JSON/content-type/size guards, timeouts, sanitized delivery)
- [x] WhatsApp CTAs consistent sitewide (button + text link from config)
- [x] Analytics helpers emit named events; GA4 loads when measurement ID is set
- [x] `service_view`, `portfolio_view`, `page_view` wired
- [x] No secrets exposed to browser
- [x] `typecheck`, `lint`, and `build` pass

**Notes:**
- Production still requires `CONTACT_FORM_WEBHOOK_URL` or `RESEND_API_KEY`
- Stopped before Phase 10 per process rules

---

### Phase 10 — Mobile, a11y, performance, polish ✅ COMPLETE

**Goal:** Responsive QA, accessibility, Core Web Vitals-minded polish.

**Files created/updated:**
- `src/styles/globals.css` (contrast, reduced-motion, safe-area utility)
- `src/components/forms/FormField.tsx` (aria-invalid/describedby/required)
- `src/components/forms/HoneypotField.tsx`
- `src/components/layout/MobileNav.tsx`, `MobileCtaBar.tsx`, `SiteShell.tsx`, `Header.tsx`
- `src/components/ui/Button.tsx` (touch targets)
- `src/app/opengraph-image.tsx` (drop deprecated edge runtime)

**Acceptance criteria:**
- [x] Mobile-first layouts verified (manual browser check on homepage + checkup)
- [x] Accessibility basics covered (skip link, labels, focus return, form ARIA, nav hide)
- [x] Lint / `tsc` / `next build` pass

**Notes:**
- Muted text contrast improved; iOS safe-area padding on mobile CTA
- Stopped before Phase 11 per process rules

---

### Phase 11 — README & deployment readiness ✅ COMPLETE

**Goal:** Professional README + Vercel-ready project.

**Files created/updated:**
- `README.md` (all 15 requested topics)
- `.env.example` (already complete from Phase 9)
- This plan marked complete; Definition of Done checked

**Acceptance criteria:**
- [x] README covers all 15 requested topics
- [x] Production build passes
- [x] Definition of Done checklist satisfied
- [x] Customer journey verified across primary routes

**Go-live reminders:**
1. Set real `NEXT_PUBLIC_SITE_URL`, WhatsApp, email/phone
2. Configure `CONTACT_FORM_WEBHOOK_URL` or `RESEND_API_KEY`
3. Optionally set `NEXT_PUBLIC_GA_MEASUREMENT_ID`
4. Deploy to Vercel and submit sitemap in Search Console

---

## 8. Definition of Done (V1)

- [x] Visitor understands NAKI within seconds
- [x] Services clear for non-technical owners
- [x] Free Digital Checkup prominent
- [x] Portfolio shows 2 concept projects (labeled)
- [x] WhatsApp works from config
- [x] Contact + checkup forms work
- [x] Mobile responsive + fast
- [x] Metadata, sitemap, robots, structured data
- [x] Clean URLs
- [x] Accessibility basics
- [x] No fake testimonials/results
- [x] Lint, TypeScript, production build pass
- [x] Ready for Vercel deployment

---

## 9. Process rules (confirmed)

For every phase:

1. State goal
2. List files changed
3. Define acceptance criteria
4. Implement **only that phase**
5. Run relevant checks
6. Fix errors
7. Update this plan
8. **Stop** until instructed to continue

---

## 10. Decisions resolved

1. **Architecture** — implemented as planned
2. **Design direction** — deep earth green + warm amber
3. **Contact details** — placeholders until production env is set
4. **Form delivery** — webhook and/or Resend via env (documented in README)
5. **Proceed to Phase 1?**

Once approved, Phase 1 will scaffold the Next.js project and central configuration only.
