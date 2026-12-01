# AGENTS.md — Mediara Official Website

> Primary system context, architecture reference, and operating instructions for AI coding agents working on the Mediara website codebase. Originally built on the Plexify Creative Agency Tailwind CSS Template (DexignZone v2.0); the unused template pages, vendors, and assets have since been removed.

## 1. Project Overview

* **Name** : Mediara Official Website
* **Description** : A high-conversion single-page website for Mediara — a web design service focused on **Landing Pages** and **Company Profile websites**, with a **Custom** option for larger needs.
* **Goal** : Build trust, show real work, and turn visitors into WhatsApp leads. Visitors pick a package, choose add-ons, and send a pre-filled WhatsApp message.
* **Target Users** : MSMEs (UMKM), service businesses, local brands, institutions, and individuals who need a professional website quickly and affordably.
* **Language** : All customer-facing copy is in **Bahasa Indonesia** (`<html lang="id">`).
* **Architecture** : Static single-page site built with Vite. No backend, no database, no PHP/SMTP. One small React island renders the package dialog.
* **Status** : Active development

## 2. Services & Pricing (content source of truth)

| Package | Price | Scope | CTA |
|---|---|---|---|
| Landing Page | Rp599.000 (shown as `Rp599rb`) | 1 page | "Pilih Paket" → opens package dialog |
| Company Profile | Rp1.349.000 (shown as `Rp1.349rb`) | max 5 pages | "Pilih Paket" → opens package dialog |
| Custom | by discussion | flexible | "Chat via WhatsApp" → direct WhatsApp link (no dialog) |

**Core features (every package):**
* Design, performance & accessibility: Custom Design, Responsive Design, Interactive Elements, High Performance, Web Accessibility, Revisi 1x
* Page sections & content: Product & Service Showcase, Portfolio & Image Gallery, Testimonial Section, FAQ Section, Contact Information & Form, Google Maps
* Integrations & optimization: WhatsApp Integration, Social Media Integration, Basic SEO Optimization, Domain 1 tahun (`.my.id`, revealed only in the tooltip)

The pricing cards show only a curated subset of these features (the ones visitors look for most). The full list is not rendered on the page.

**Add-ons** (defined once in `src/assets/react/pricing-data.js`):

| Add-on | Price | Notes |
|---|---|---|
| Dark Mode | 150.000 | |
| Loading Animation | 100.000 | |
| Custom Cursor | 75.000 | |
| Google Analytics 4 | 100.000 | |
| AI Chatbot | 500.000 | |
| Payment Gateway | 300.000 | |
| Multi-language | 200.000 | |
| CMS | 250.000 | |
| Tambah Halaman | 150.000 / halaman | Company Profile only, has a quantity field |
| Domain .com | 200.000 | upgrade from `.my.id` |
| Jasa Desain Eksklusif | 200.000 | original concept + mockup approved before development |

**Design positioning (keep consistent everywhere):** without the design add-on, "Custom Design" means the site is tailored to the client's brand (logo, colors, style) **based on reference websites the client provides**. The *Jasa Desain Eksklusif* add-on means an **original concept designed from scratch, with a mockup the client approves before development**. Describe the process and the deliverable, not the internal tools used.

**WhatsApp number:** `6282115451424` (+62 821-1545-1424). Every contact CTA uses `https://wa.me/6282115451424?text=<URL-encoded message>`.

## 3. Tech Stack

* **Build tool** : Vite 8 (`root: "src"`, output `dist/`, `base: "./"` for GitHub Pages sub-path)
* **Styling** : Tailwind CSS v4 via `@tailwindcss/vite` (no separate compile step, no `style.css`)
* **Font** : Kanit (Google Fonts)
* **Icons** : Font Awesome 6 Free (`src/assets/icons/font-awesome`)
* **Animation** : GSAP + ScrollTrigger + ScrollSmoother + SplitText (classic scripts in `src/assets/vendor`)
* **Package dialog** : React 19 + `@radix-ui/react-dialog` (module entry `src/assets/react/main.jsx`, bundled by Vite with `@vitejs/plugin-react`)
* **Site scripts** : `src/assets/js/custom.js` (menu, accordion, theme toggle, tooltips, etc.) and `src/assets/js/animation.js` (GSAP effects) — classic scripts, copied as-is to `dist` by `vite-plugin-static-copy`
* **Deployment** : GitHub Pages via `gh-pages` (`homepage: https://enghalih.github.io/mediara`)

## 4. Commands

```bash
npm install          # install dependencies
npm run dev          # Vite dev server with hot reload
npm run build        # production build to dist/
npm run preview      # serve the built dist/ locally
npm run deploy       # build, then publish dist/ to the gh-pages branch
```

## 5. Project Structure

```
web-mediara/
├── vite.config.js            # root=src, React + Tailwind plugins, static copy of js/ & vendor/
├── package.json
├── AGENTS..md                # this file
├── design.md                 # brand colors & visual guidelines
├── prd_website_mediara.md    # original PRD (pricing/services section is outdated; see §2)
└── src/
    ├── index.html            # THE ONLY PAGE (all sections)
    └── assets/
        ├── css/
        │   ├── tailwind.css          # entry: @theme tokens + imports
        │   ├── abstract/variable.css # brand color variables
        │   ├── base/                 # base, grid, global, keyframes, preloader
        │   ├── components/           # btn, accordion, project-management, tooltip, package-modal
        │   ├── layout/               # header, index (section-level effects)
        │   └── pages/pricing.css     # pricing card states
        ├── js/
        │   ├── custom.js             # UI handlers incl. ⓘ tooltips
        │   └── animation.js          # GSAP ScrollSmoother & scroll effects
        ├── react/
        │   ├── main.jsx              # mounts the dialog into #package-dialog-root
        │   ├── PackageDialog.jsx     # Radix Dialog: add-on checklist, total, WhatsApp link
        │   └── pricing-data.js       # ADD-ONS DATA + WA number + Rupiah formatter
        ├── vendor/                   # gsap, ScrollTrigger, ScrollSmoother, SplitText
        ├── icons/font-awesome/
        ├── images/
        └── video/
```

### Page sections (`src/index.html`, in order)
1. Hero (`#hero`) + benefit strip (4 cards with Font Awesome icons)
2. Portfolio (`#portfolio`)
3. Workflow timeline (`#workflow`) — 6 steps
4. Pricing (`#pricing`) — 3 cards
5. FAQ (`#faq`) — accordion
6. Footer & contact (`#contact`)

Plus, outside `#smooth-wrapper`: `#package-dialog-root` (React mount point) and the scroll-to-top button.

## 6. How To Change Common Things

* **Add-on name/price/tooltip** → edit `ADDONS` in `src/assets/react/pricing-data.js` (the dialog reads only from here).
* **Package price** → update both the visible price text in the card **and** `data-package-price` on its "Pilih Paket" button in `index.html`.
* **Package card features** → edit the `<ul class="list-items">` items inside the card.
* **New package with dialog** → give its button `data-package-open="<id>" data-package-name="<Name>" data-package-price="<number>"`; restrict add-ons to it with `packages: ["<id>"]` in `pricing-data.js`.
* **WhatsApp message format** → `buildMessage()` in `PackageDialog.jsx`.

## 7. Code Conventions

* **Reuse the existing design system.** Use the Tailwind tokens from `tailwind.css` (`--spacing: 1px`, so `p-40` = 40px; colors like `primary`, `dark`, `lightgrey`, `card`) and existing component classes (`btn`, `pricing-wrapper`, `custom-accordion`, …) before inventing new ones. Every UI change must work in both dark and light themes (`dark:` variants).
* **Component CSS** goes in `src/assets/css/components/<name>.css` and is imported from `components/components.css`.
* **Jargon needs a tooltip.** Any term a layperson may not know (SEO, CMS, FAQ, Payment Gateway, etc.) gets an ⓘ tooltip with a plain-language explanation:
  ```html
  <span class="info-tip"><button type="button" class="info-tip-btn" aria-label="Penjelasan SEO dasar"><i class="fa-solid fa-circle-info" aria-hidden="true"></i></button><span class="info-tip-content" role="tooltip">…</span></span>
  ```
  `custom.js` wires ARIA, tap-to-open on touch devices, and keeps the bubble inside the viewport (or the nearest `[data-tip-boundary]`). In React, use the `InfoTip` component in `PackageDialog.jsx`.
* **Copy style:** Bahasa Indonesia, benefit-first, short sentences, address the reader as "Anda". Rupiah without a space (`Rp599rb`, `Rp1.349.000`). Don't promise anything the business doesn't actually deliver.
* **Images:** always include a meaningful `alt`. Prefer `.webp` for new images.
* **Scripts:** keep vendor and site scripts at the bottom of `<body>` in this order: gsap → ScrollTrigger → ScrollSmoother → SplitText → `animation.js` → `custom.js` → `react/main.jsx` (module).
* **ScrollSmoother caveat:** overlays/modals must be rendered outside `#smooth-wrapper` (portal) and should pause the smoother while open (`ScrollSmoother.get().paused(true)`).
* **Naming:** files and folders in kebab-case (React components in PascalCase).

## 8. Static Architecture Rules

* 100% static. NO backend scripts, NO database, NO Express/PHP servers, NO form backends.
* All lead capture goes through WhatsApp click-to-chat links.

## 9. Git Rules (MANDATORY: AUTO-COMMIT AFTER EVERY TASK)

> Immediately after finishing a task that changes the codebase, commit the changes before concluding your response.

```bash
git add .
git commit -m "[type]: concise description"
```

Commit types:
* `feat` : new feature, section, or content/copy update
* `fix` : bug, broken link, path, or layout fix
* `refactor` : restructuring without changing behavior
* `docs` : documentation or PRD updates
* `chore` : dependencies, build config, cleanup

## 10. Do Not

* **DO NOT** add a backend, server, or database.
* **DO NOT** reintroduce removed template vendors (Swiper, WOW.js, Animate.css, lightGallery, etc.) unless a feature actually needs them.
* **DO NOT** hard-code add-on prices outside `pricing-data.js`.
* **DO NOT** ship UI that only works in one theme (dark/light) or only on desktop.
* **DO NOT** leave changes uncommitted (see §9).
