# Sundee Fundee Web

Public marketing, blog, donations, and printable workout-plan downloads for
`sundeefundee.com`.

The native iOS app is the live app product. The website exists for marketing,
SEO content, donation checkout, roadmap/legal pages, and PDF workout plans.

## Quick start

```bash
npm install
npm run dev
```

Local dev runs at `http://localhost:3000`.

Stripe checkout requires `STRIPE_SECRET_KEY` in your environment. Stripe webhook
persistence can optionally use Supabase with `NEXT_PUBLIC_SUPABASE_URL` and
server-only `SUPABASE_SERVICE_ROLE_KEY`. Start from `.env.example` for local
setup.

Google Search Console verification can be added with
`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`; the root layout will emit the matching
verification meta tag when the value is present.

## SEO operations

Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` when this environment should emit the
Search Console verification meta tag. Follow the monthly workflow in
`docs/seo/search-console-workflow.md` for Search Console exports and page
refresh work. That workflow treats CTR in direct Google Search Console export
percentage form, such as `0.39` for `0.39%`, unless you explicitly normalize it
before scoring. Validate SEO changes with `npm run test:metadata` and
`npm run test:seo` before deploy.

## Commands

```bash
npm run dev        # local development
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
npm run build      # Next production build
npm test           # vitest unit tests
npm run test:metadata # SEO metadata length and uniqueness checks
npm run test:seo   # sitemap, schema, robots, and SEO route checks
```

## Project shape

```text
src/
  app/
    page.tsx               # marketing home
    blog/                  # blog index, posts, JSON content
    workout-plans/page.tsx # printable PDF plan downloads
    privacy/page.tsx       # privacy policy
    terms/page.tsx         # terms of use
  components/
    AppStoreButtons.tsx
    SiteHeader.tsx
    SiteFooter.tsx
  lib/
    donations/             # Stripe checkout/webhook helpers
    workout-plans.ts       # printable PDF plan catalog
    site.ts                # public site constants and App Store URLs
supabase/
  migrations/              # optional donation webhook persistence tables
public/
  Logo.jpeg
  workout-plans/           # PDF plans and cover images
```

## Content

Blog posts live in `src/app/blog/content/*.json`.

App Store links and shared site metadata live in `src/lib/site.ts`.

## Deployment

The site is hosted on Vercel. DNS for
`sundeefundee.com` is managed in Cloudflare and points at Vercel.

Production environment variables (`STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`,
`NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and optionally
`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`) are set in the Vercel project settings.
The Stripe webhook endpoint is `https://sundeefundee.com/api/stripe/webhook`.

CI (`.github/workflows/ci.yml`) runs lint, typecheck, unit tests, both SEO
checks, and a production build on every pull request.
