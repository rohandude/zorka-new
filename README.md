# ZORKA — Fine Dine Restaurant Website

A premium, fully static restaurant website built for real-world deployment
on GitHub Pages. No backend, no build step, no package manager — clone it,
upload it, and it works.

---

## 📋 Table of Contents

1. [Project Overview](#-project-overview)
2. [Folder Structure](#-folder-structure)
3. [Technology Stack](#-technology-stack)
4. [Features](#-features)
5. [Replacing Placeholder Images](#️-replacing-placeholder-images)
6. [Changing Restaurant Information](#️-changing-restaurant-information)
7. [Deploying to GitHub Pages](#-deploying-to-github-pages)
8. [Customization Guide](#-customization-guide)
9. [Browser Support](#-browser-support)
10. [Performance Notes](#-performance-notes)
11. [Accessibility](#-accessibility)
12. [Troubleshooting](#-troubleshooting)

---

## 🍽 Project Overview

ZORKA is a one-page, cinematic restaurant website covering the full guest
journey: hero introduction, brand story, signature dishes, daily offers,
a 25-category menu explorer, combo meals, a chef spotlight, social proof
(testimonials + trust badges), a photo gallery, FAQ, and a reservation /
contact section — all wrapped in GSAP-driven scroll animations, a custom
cursor, magnetic buttons, and a Lenis-smoothed scroll experience.

Every menu item — signature dish, combo, or full-menu item — opens a
detailed modal with image, price, calories, protein/carbs/fat, ingredients,
prep time, popularity, rating, veg/non-veg status, and chef recommendation.

The entire experience runs from static HTML/CSS/JS files with zero
server-side dependencies, so it deploys anywhere static files are served
— GitHub Pages, Netlify, Vercel, S3, or a plain Apache/Nginx box.

## 📁 Folder Structure

```
/
├── index.html              Main page — all sections live here
├── 404.html                Custom "page not found" error page
├── manifest.json           Web app manifest (installable, theme color)
├── browserconfig.xml       Windows/Edge tile configuration
├── robots.txt              Crawler rules + sitemap reference
├── sitemap.xml             XML sitemap for search engines
├── favicon.ico             Multi-resolution legacy favicon
├── README.md               You are here
│
├── css/
│   ├── variables.css       Design tokens: colors, spacing, type scale, shadows
│   ├── style.css           Base styles + every section's component CSS
│   ├── animations.css      Keyframes and reveal states
│   └── responsive.css      Breakpoint overrides (mobile → 4K)
│
├── js/
│   ├── utils.js            Shared helper functions (debounce, lerp, focus trap…)
│   ├── data.js             ALL content: categories, menu items, combos,
│   │                       testimonials, FAQ, gallery — edit here first
│   ├── menu.js              Renders sections from data.js + interactions
│   │                        (sliders, filters, countdowns, accordion)
│   ├── modal.js              Food detail modal + full-menu explorer overlay
│   ├── scroll.js             Lenis smooth-scroll setup
│   ├── animation.js          GSAP/ScrollTrigger reveals, cursor, preloader,
│   │                         parallax, ripple, tilt, back-to-top, scroll-spy
│   └── main.js               Entry point
│
└── assets/
    ├── images/              Placeholder images, organized by category:
    │   ├── pizza/  burger/  pasta/  desserts/  sushi/  biryani/
    │   ├── drinks/  salads/  soups/  seafood/  indian/  chinese/
    │   ├── continental/  mexican/  italian/  thai/  bbq/  snacks/
    │   ├── breakfast/  vegan/  bakery/  juices/  mocktails/  sandwich/
    │   ├── kids/  combo/  offers/  gallery/  chef/  avatars/  hero/
    │   └── (one subfolder per menu category + supporting sections)
    ├── icons/                Favicons, apple-touch-icon, Windows tiles
    ├── videos/                (empty — drop an optional hero video here)
    └── fonts/                  (empty — self-host fonts here if desired)
```

> **Why so many image folders?** Each of the 25 menu categories shown on
> the site (pizza, burger, biryani, sushi, etc.) has its own folder so
> photos stay organized exactly the way they're referenced in `data.js`.
> This is intentionally more granular than a generic `food/` dump — it
> means you always know exactly where a given dish's photo belongs.

## 🛠 Technology Stack

| Layer | Choice | Why |
|---|---|---|
| Markup | HTML5 | Semantic, accessible, zero build step |
| Styling | CSS3 (custom properties) | No preprocessor needed; tokens in `variables.css` |
| Scripting | Vanilla JavaScript (ES6+) | No framework overhead, no bundler required |
| Animation | GSAP + ScrollTrigger | Scroll-driven reveals, timelines |
| Smooth scroll | Lenis | Buttery-smooth inertial scrolling |
| Text splitting | SplitType | Character-level hero title animation |
| Icons | Lucide | Consistent, tree-shakeable SVG icon set |
| Fonts | Google Fonts (Playfair Display, Inter, Great Vibes) | Loaded via `<link>`, `font-display: swap` |

All four libraries load from public CDNs (unpkg / cdnjs) via `<script defer>`
tags — there is no `npm install`, no `node_modules`, and no build pipeline.
Everything degrades gracefully if a CDN script is slow or blocked (see
[Performance Notes](#-performance-notes)).

## ✨ Features

- **12 fully built sections**: preloader, sticky nav, hero, brand story,
  signature dishes, today's offers, 25 food categories, combo meals, chef
  spotlight + "Why ZORKA" checklist, testimonials + trust badges, gallery,
  FAQ, and reservation/contact — plus footer.
- **Food detail modal** on every clickable item (dish, combo, or full-menu
  entry): image, price, calories, protein/carbs/fat, ingredients, prep
  time, popularity meter, rating, veg/non-veg badge, chef recommendation.
- **Full menu explorer**: a full-screen, category-filterable grid opened
  from any category chip or "View Menu" button.
- **Cinematic animation layer**: GSAP scroll reveals, SplitType hero title
  reveal, Ken Burns background zoom, rising steam wisps, mouse parallax,
  custom cursor, magnetic buttons, ripple clicks, 3D card tilt, a
  "write-on" chef signature reveal, and a golden-particle preloader.
- **Auto-sliding offers** with a live (visual-only) countdown, pausing on
  hover/focus and respecting `prefers-reduced-motion`.
- **Gallery** with category filters and a full lightbox (keyboard
  arrow-key navigation, prev/next buttons, focus trap).
- **Scroll-spy navigation** — the active nav link highlights automatically
  via `IntersectionObserver` as you scroll.
- **Back-to-top button**, scroll-progress bar, smooth in-page anchor
  scrolling.
- **Reservation + newsletter forms** that work standalone (see the
  Reservation Form Note below) with client-side validation and a success
  state — no backend required.
- **Fully responsive**: six breakpoints from 320px phones to 4K/ultra-wide
  displays, with true structural reflow (not just scaling).
- **Accessible by default**: skip link, visible focus states, ARIA roles
  and labels on all dialogs, focus traps in modals/mobile menu, semantic
  landmarks, and full `prefers-reduced-motion` support.
- **SEO-ready**: descriptive meta tags, Open Graph + Twitter Card tags,
  Schema.org `Restaurant` structured data, `robots.txt`, `sitemap.xml`.
- **PWA-lite**: `manifest.json` + full favicon/icon set so the site can be
  "installed" to a phone home screen with proper branding.

## 🖼️ Replacing Placeholder Images

Every image on the site is a generated placeholder living at its **real,
final path** (e.g. `assets/images/pizza/margherita.webp`). Nothing needs
to be renamed or rewired in the code — just replace the file:

1. Shoot or source your photo.
2. Export it at roughly the same aspect ratio as the placeholder it's
   replacing (square photos for menu items, wider for hero/offers).
3. Save it with the **exact same filename**, into the **exact same
   folder**, overwriting the placeholder.
4. Refresh the page — done. No HTML/CSS/JS edits required.

**Recommended formats:**
- `.webp` for all photography (smaller file size, high quality, supported
  by every modern browser).
- `.png` for the four floating garnish icons in the hero
  (`assets/images/hero/float-*.png`) since they need transparency.

**Recommended sizes** (matches the placeholders exactly, so layouts never
shift):

| Image type | Folder pattern | Recommended size |
|---|---|---|
| Hero background | `hero/hero-background.webp` | 1920×1080 |
| Menu item photo | `<category>/<item-name>.webp` | 560×560 (square) |
| Combo photo | `combo/*.webp` | 480×500 |
| Offer photo | `offers/*.webp` | 480×384 |
| Gallery photo | `gallery/*.webp` | 600×600 (square) |
| Testimonial avatar | `avatars/*.webp` | 176×176 (square) |
| Chef portrait | `chef/chef-rahul-verma.webp` | 600×720 |

## ✏️ Changing Restaurant Information

All text content lives in one of two places:

**1. `js/data.js`** — every menu item, combo, offer, testimonial, FAQ
entry, and gallery caption. This is plain JavaScript objects/arrays;
add, remove, or edit an entry and it re-renders automatically. Every
object you add to `menuItems` automatically becomes clickable and opens
the full detail modal — no other code changes needed.

**2. `index.html`** — static copy that doesn't come from a data list:
restaurant name, hero headline, address, phone number, opening hours,
chef bio, and footer links. Search for these common strings to update
them everywhere they appear:

| What to change | Find this in `index.html` |
|---|---|
| Restaurant name | `ZORKA` (appears in `<title>`, nav logo, footer, structured data) |
| Phone number | `+91 98765 43210` / `+919876543210` |
| Email | `hello@zorka.com` |
| Address | `123 Food Street, Culinary District` |
| Opening hours | `7:00 AM – 11:00 PM` |
| Social links | `href="#"` placeholders in `.footer-social` — replace with real URLs |
| Chef name/bio | Inside the `<section id="chef">` block |

Also update the Schema.org JSON-LD block near the top of `<head>` (the
`<script type="application/ld+json">` block) with your real address,
phone number, and cuisine list — this is what search engines read to
build rich results.

Don't forget to swap the placeholder domain `zorka-restaurant.example`
in `index.html` (canonical/OG tags), `robots.txt`, and `sitemap.xml` for
your real domain once you have one.

## 🚀 Deploying to GitHub Pages

1. Push this entire folder's contents to the root of a GitHub repository
   (or to a `/docs` folder if you prefer — just set that in Pages
   settings).
2. Go to **Settings → Pages** in your repository.
3. Under **Source**, choose the branch (usually `main`) and the root
   folder.
4. Save. Your site goes live at `https://<username>.github.io/<repo>/`
   within a minute or two.

No configuration file, no `npm install`, no build process, no GitHub
Action required — this is what `.nojekyll` in the project root is for:
it tells GitHub Pages to serve the files exactly as-is, skipping Jekyll
processing (which would otherwise ignore folders starting with `_` and
could interfere with some file types).

**Custom domain:** add a `CNAME` file containing just your domain name
to the project root, then configure the DNS records GitHub's Pages
documentation specifies for your domain registrar.

## 🎨 Customization Guide

**Colors, spacing, type scale, shadows** — all defined once as CSS custom
properties in `css/variables.css`. Change a value there and it updates
everywhere that token is used. Key tokens:

```css
--bg-primary: #090909;        /* main background */
--accent-primary: #F59E0B;    /* signature gold accent */
--font-display: 'Playfair Display', Georgia, serif;
--font-body: 'Inter', -apple-system, sans-serif;
```

**Section order** — every section in `index.html` is a self-contained
`<section>` with its own `id`; reordering sections in the HTML is safe
as long as you also update the corresponding nav `href="#id"` links. The
scroll-spy reads nav `href`s automatically, so usually no JS change is
needed at all.

**Adding a new menu category:**
1. Add an entry to the `categories` array in `js/data.js` with a unique
   `id`, `name`, and a valid Lucide icon name (browse names at
   lucide.dev/icons).
2. Add matching items to the `menuItems` array with that same `category`
   id.
3. Create the image folder `assets/images/<category-id>/` and drop in
   photos referenced by each item's `image` path.

**Disabling an animation** — every animation module in `js/animation.js`
is a small, independent function called once from `boot()`. Comment out
the relevant call (e.g. `initHeroMouseParallax()`) to disable just that
effect without touching anything else.

### Reservation Form Note

The reservation and newsletter forms simulate a successful submission
client-side (GitHub Pages can't run a backend). To wire up real email
delivery without standing up a server, point the form at a service like
FormSubmit.co:

1. Add `action="https://formsubmit.co/your@email.com"` and
   `method="POST"` to the `<form id="reservationForm">` tag in
   `index.html`.
2. Remove the `e.preventDefault()` line (and the `setTimeout` success
   simulation) inside `initForms()` in `js/menu.js`.
3. FormSubmit will redirect to a confirmation page after submission by
   default, or you can pass a `_next` hidden field to redirect back to
   your own site.

## 🌐 Browser Support

Built and tested against the last two versions of:

- Chrome / Edge (Chromium)
- Firefox
- Safari (macOS + iOS)
- Samsung Internet

The site uses modern-but-widely-supported JS (optional chaining,
`IntersectionObserver`, CSS custom properties, `clip-path`, `backdrop-filter`)
and does **not** support Internet Explorer 11. All animation and cursor
effects degrade gracefully — if a feature isn't supported (or a CDN
script fails to load), the affected enhancement simply doesn't run and
the underlying content remains fully visible and usable.

## ⚡ Performance Notes

- The hero background image is preloaded (`<link rel="preload" fetchpriority="high">`)
  since it's the page's Largest Contentful Paint element.
- Every image below the fold uses `loading="lazy"`.
- Every image has explicit `width`/`height` attributes so the browser
  reserves space before the image loads, preventing layout shift (CLS).
- Fonts load with `font-display: swap` so text renders immediately in a
  fallback font rather than staying invisible while fonts download.
- All animations use `transform`/`opacity` (GPU-accelerated) rather than
  properties that trigger layout/paint.
- Scroll and resize handlers are debounced/throttled (see `js/utils.js`).
- `prefers-reduced-motion` disables all non-essential motion, including
  autoplay, parallax, and the custom cursor.
- No render-blocking custom JS — all app scripts load with `defer`.

## ♿ Accessibility

- Skip-to-content link, visible focus states throughout, and semantic
  landmarks (`header`, `main`, `footer`, `nav`).
- Every modal (food detail, menu explorer, image lightbox) has
  `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, a focus trap,
  Escape-to-close, and returns focus to the triggering element on close.
- Gallery lightbox supports arrow-key navigation between images.
- All decorative images (floating hero garnishes, steam wisps) are
  `aria-hidden` with empty `alt` text; all meaningful images have
  descriptive `alt` text.
- Respects `prefers-reduced-motion` end-to-end.

## 🔧 Troubleshooting

**Images show as branded placeholder cards, not real photos** — that's
expected until you replace them (see above); nothing is broken.

**Animations don't run** — check the browser console for a CDN script
failure (ad blockers occasionally block unpkg.com or cdnjs.cloudflare.com).
The site remains fully readable and usable without GSAP/Lenis/SplitType;
you'll just lose the motion layer.

**Fonts look different than expected** — Google Fonts requires network
access; if it's blocked, the site falls back to system serif/sans-serif
fonts automatically.

**GitHub Pages shows a 404 for the whole site** — double-check the Pages
source branch/folder matches where you actually pushed `index.html`, and
that `.nojekyll` is present in the same folder as `index.html`.
