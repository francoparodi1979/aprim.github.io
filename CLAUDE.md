# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server (localhost:3000)
npm run build        # Static export → out/ (this IS the production build)
npm run typecheck    # TypeScript check (no emit)
```

No database, no Docker, no required env vars. `NEXT_PUBLIC_SITE_URL` (optional) sets the canonical origin used by `sitemap.ts`, `robots.ts`, and `metadataBase`.

## Architecture

**Stack**: Next.js 15 App Router with `output: "export"` (fully static site), React 19, TypeScript (strict), Tailwind CSS v4, MDX study content, FormSubmit for the contact form.

**There is no backend.** The site is exported to plain HTML/CSS/JS in `out/` and served by GitHub Pages. Anything requiring a server (API routes, ISR/`revalidate`, response headers, image optimization) will break the build or silently not work — don't add them.

### Page structure

All pages live under `src/app/` and are React Server Components rendered at build time:

- Static marketing pages: `/`, `about`, `patients`, `physicians`, `sponsors`, `contact`
- `studies/[slug]/page.tsx` — renders one study (uses `generateStaticParams` + `dynamicParams = false`; both required for static export). There is intentionally **no** `/studies` listing page — the home page's `#studies` portfolio grid is the catalog, and all "see studies" links point to `/#studies`. `public/studies/index.html` is a meta-refresh stub that redirects bare `/studies/` hits there (static hosts can't do server redirects).
- The `PORTFOLIO` array lives in `src/lib/content/portfolio.ts` (shared by the home grid and the sponsors table; `CAPABILITIES` in `src/lib/content/capabilities.ts` is shared by about + sponsors). It is intentionally separate from the MDX catalog — MDX studies get detail pages; portfolio-only entries deep-link to ClinicalTrials.gov. A trial not yet registered carries `protocol` instead of `nct` and renders as a non-link card marked "NCT pending" until the NCT is added.

Page-scoped CSS lives as template strings in `src/app/_styles/{home,subpages}.ts`, inlined via `<style>`; global tokens and animations in `src/app/globals.css`.

### Contact form (the only interactive feature)

`src/components/ContactForm.tsx` (`"use client"`) posts name/email/phone/message to FormSubmit's AJAX endpoint (delivering to the Veritas "contact@" shared mailbox in Microsoft 365) via fetch with an inline success state, and `_autoresponse` emails the submitter a confirmation (text in the `AUTORESPONSE` constant). The form has **no static `action`** and the address is assembled at runtime (stored reversed so the minifier can't fold it), so it never appears in the built HTML/JS — don't reintroduce either; no-JS visitors see a `<noscript>` note with the phone number. Spam filtering (Oct 2026, after bot submissions with 555-01xx numbers): `_honey` + a second honeypot named `website`, a 4-second minimum fill time, client-side rejection of 555-01xx phones, and FormSubmit's server-side `_blacklist` (the `BLACKLIST` constant — add new spam phrases there). Blocked submissions still show the success message. There is deliberately **no** health questionnaire — the form copy asks visitors not to send medical details (keeps the site out of PHI/HIPAA scope).

### Content system

Studies are MDX files in `src/content/studies/`. Frontmatter is validated by the Zod schema in `src/lib/content/studies.ts` at load time (build fails loudly on schema errors). Loader compiles frontmatter + body via `next-mdx-remote/rsc`.

When a study's status changes, update **both** the MDX frontmatter and the `PORTFOLIO` array in `src/lib/content/portfolio.ts`.

Trial statuses are synced daily from ClinicalTrials.gov by `.github/workflows/sync-trial-status.yml` → `scripts/sync-trial-status.mjs`. It only moves trials forward (recruiting → active ⇄ paused → completed/terminated; registry "Suspended" maps to "paused"), updates matching MDX frontmatter, pushes to `main`, triggers `deploy.yml`, and opens an issue listing the changes. Setting a trial to "recruiting" stays manual. Keep each trial's `status:` on its own line in `portfolio.ts` (the script edits it by regex). All trial counts on the site (home heading, about, sponsors) are computed from `PORTFOLIO` — never hardcode them.

### Spanish version (/es/)

Added Nov 2026. `src/lib/i18n.ts` defines `Lang` ("en" | "es"), `lp(lang, path)` for localized links, and `alternates()` for hreflang metadata. Home, about, patients, contact, and every study page have Spanish mirrors under `src/app/es/`; physician, sponsor, and legal pages are English-only and Spanish links fall back to them.

- Page markup lives once in `src/views/*View.tsx`, each with a `T = { en, es }` copy object; `src/app/<page>/page.tsx` and `src/app/es/<page>/page.tsx` are thin wrappers. **Any copy change needs both the `en` and `es` entries.**
- `SiteNav`, `SiteFooter`, and `ContactForm` take a `lang` prop. Spanish form submissions arrive with the subject "Nueva consulta EN ESPAÑOL" and get a Spanish autoresponse.
- Spanish study pages: `src/content/studies/es/<slug>.mdx` holds only `title`, `shortSummary`, and body. Status, phase, NCT, and sponsor always come from the English MDX, so the daily status sync covers both languages. A new study needs a Spanish file too (without one, the Spanish page shows the English text with a note). If a study's English body text changes (e.g., its "Status at Veritas" section), update the Spanish file to match.
- Spanish trial-card titles: `TITLE_ES` in `src/lib/content/portfolio-es.ts`, keyed by NCT — kept out of `portfolio.ts` so the sync script's regex edits are unaffected. Add an entry for every new trial.
- **Every English change must also be made in Spanish** (owner's rule). Enforced: `npm run build` runs `scripts/check-translations.mjs` first, which stops the build (so nothing deploys) if an English study page has no Spanish file, if its text changed since the Spanish file was last stamped (`sourceHash`), or if a PORTFOLIO trial has no `TITLE_ES` entry. After updating a Spanish study file, run `node scripts/check-translations.mjs --stamp <slug>`.
- The daily ClinicalTrials.gov sync updates both languages: it rewrites the "Status at Veritas" / "Estado en Veritas" section (standard wording in `scripts/translations.mjs`) on both pages and re-stamps the Spanish file. Other now-stale wording is listed in the issue it opens, for updating in both languages.
- The root layout renders `<html lang="en">`; `src/app/es/layout.tsx` switches it to `es` with an inline script.

### Path alias

`@/*` maps to `src/*` (configured in `tsconfig.json`).

## Deployment

Push to `main` → `.github/workflows/deploy.yml` builds and deploys to GitHub Pages. The workflow sets `NEXT_PUBLIC_SITE_URL=https://veritasclinical.org`; update it there if the domain changes. `public/.nojekyll` must remain (Pages would otherwise ignore `_next/` directories).

## Key design decisions

- **Static-first**: every page is pre-rendered at build time. `trailingSlash: true` and `images.unoptimized: true` are required for GitHub Pages.
- **No backend by design**: form handling is delegated to FormSubmit. The former Drizzle/Postgres/Resend/Turnstile backend was removed in July 2026 — see git history if it ever needs to be resurrected.
- **No PHI by design**: only name, email, phone, and a free-text message are collected, with explicit copy discouraging medical details.
