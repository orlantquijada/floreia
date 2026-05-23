# Floreia Reference Port

Tracks the port of the static reference HTML into `apps/web` (Astro + Tailwind v4).

- Reference HTML: `~/Work/practice/floreia/Floreia.com - a sustainable fashion manufacturer in the Philippines.html`
- Reference assets: `~/Work/practice/floreia/Floreia.com - a sustainable fashion manufacturer in the Philippines_files/`

## 1. Section inventory

Visible top-level sections, with HTML line ranges. Hidden porn-spam widgets inside the footer (`<div style="overflow: auto; position: absolute; height: 0pt; width: 0pt;">` blocks, ~501-515) and the WordPress side-panel mobile menu (~590-696) are explicitly skipped.

| # | Section | HTML lines | Notes |
| --- | --- | --- | --- |
| 1 | Site header | 300-340 | Logo center, hamburger left, search icon right. Sticky. |
| 2 | Hero slider | 350-370 | 10 fullscreen banner slides, autoplay, fade, dots + arrows. WP `slick` slider. |
| 3 | Welcome intro | 370-378 | Centered `<h1>Welcome</h1>` + tagline. |
| 4 | Banner stack | 378-432 | 2-col grid of 6 image banners with title + CTA: Material Innovation, Our Story, Table Accessories, Bridal Set (left); Our Favorites, Dividers (right). |
| 5 | Featured Products | 432-463 | Centered heading + paragraph, then 3-up lightbox image grid. |
| 6 | Visit Us | 463-478 | Centered heading + paragraph + inline `Connect with Us` link + wide footer image. |
| 7 | Site footer | 488-570 | 4 columns: gold logo + address, Meet Floreia, Customer Care, Follow Us (social). |
| 8 | Footer copyright | 561-570 | Single-line copyright bar. |

## 2. Runtime inventory & disposition

| Resource | Disposition |
| --- | --- |
| Jost (Google font) | Keep — already loaded via Astro `Font` in `base-layout.astro`. |
| Font Awesome + Pe-icon-7 | Drop — replace icons with inline SVG (Feather-style). |
| `jquery.min.js`, `jquery-migrate` | Drop. |
| `slick.min.js` (hero slider) | Replace with vanilla JS in `<script is:inline>` (already implemented in `index.astro`). |
| `isotope.pkgd.min.js`, `packery-mode` | Drop — products grid is a static CSS grid. |
| `lightbox.min.js`, `magnific-popup` | Drop — no lightbox in MVP. |
| `lazysizes.min.js`, `smush-lazy-load` | Drop — use native `loading="lazy"`. |
| `imagesloaded`, `isInViewport`, `arrive`, `mobile-detect`, `modernizr`, `perfect-scrollbar`, `sticky-kit`, `underscore`, `rbtools`, `vc-waypoints`, `vc_grid`, `js_composer_front`, `goya-app`, `rs6` (Revolution Slider) | Drop. Heavy WP runtime not needed. |
| `wp-emoji-release.min.js` | Drop. |
| `all.min.css`, `v4-shims.min.css`, `core.css`, `grid.css`, `style.css`, `style_002.css`, `style_003.css`, `vc-elements.css`, `js_composer.min.css`, `rs6.css`, `animate.min.css`, `lightbox.min.css` | Drop — Tailwind v4 utilities + tokens in `global.css` cover all rendered styling. |

## 3. Asset mapping

Only assets referenced by **visible** sections. Hero slider images point to remote `floreia.com/wp-content/uploads/...` URLs in the reference and are **not** present in `_files/`; mapping below uses the closest available local file or marks `MISSING` for slides that must be downloaded separately before the hero port.

| Source (`_files/<file>`) | Target (`apps/web/public/images/<file>`) | Used by |
| --- | --- | --- |
| `floreia-green-logo.png` | `images/floreia-green-logo.png` | Site header logo |
| `Floreia-Gold.png` | `images/floreia-gold.png` | Footer logo |
| `DSCF1916-edited-2-scaled.jpg` | `images/material-innovation.jpg` | Banner stack — Material Innovation |
| `DSCF2112-edited-2-scaled.jpg` | `images/our-story.jpg` | Banner stack — Our Story |
| `FLRIAHome0210-8-1.jpg` | `images/table-accessories.jpg` | Banner stack — Table Accessories |
| `DSCF9841-1-scaled.jpg` | `images/bridal-set.jpg` | Banner stack — Bridal Set |
| `27.jpg` | `images/our-favorites.jpg` | Banner stack — Our Favorites |
| `FLRIAHome0210-138-1-scaled.jpg` | `images/dividers.jpg` | Banner stack — Dividers |
| `WL21-017-PERRIN-1024x1024.jpg` | `images/featured-wall-decors.jpg` | Featured Products grid (1/3) |
| `1-1-683x1024.jpg` | `images/featured-fashion-accessories.jpg` | Featured Products grid (2/3) |
| `BP21-21002-KREY-1024x782.jpg` | `images/featured-bp21.jpg` | Featured Products grid (3/3) |
| `Floreia-479-cropped-2-scaled.jpg` | `images/visit-us.jpg` | Visit Us hero image |
| MISSING (`Main-Page-Slide-{02,03,08,09,10-1,11,13-2,14}.jpg`, `NLe0827-313-scaled.jpg`, `32-scaled.jpg`) | `images/hero/slide-{01..10}.jpg` | Hero slider — must download from `https://www.floreia.com/wp-content/uploads/2021/10/` before hero port. |

Smaller responsive variants in `_files/` (e.g. `-150x107`, `-768x549`, `-1024x683`) can be dropped — Astro image build handles responsive sizes from the originals.

## 4. Theme tokens — diff vs. reference

Inspected inline `style="..."` attributes and Gutenberg CSS classes in the visible markup. Hex values that surface:

| Hex       | Already covered?                                |
| --------- | ----------------------------------------------- |
| `#19322f` | ✅ `--color-forest` (used as inline footer bg). |
| `#f8f8f8` | ✅ `--color-shade` (social icon color).         |
| `#b9a16b` | ✅ `--color-accent` (footer headings).          |
| `#fff`    | ✅ `--color-white`.                             |

No net-new colors. No new font families. `global.css` is unchanged.

## 5. Component split plan

Each top-level section becomes its own `.astro` under `apps/web/src/components/sections/`. `index.astro` becomes a thin composition that imports them in order.

| Component file | Wraps in `<Section>`? | Source section(s) |
| --- | --- | --- |
| `SiteHeader.astro` | No (sticky `<header>`, full-bleed) | 1 |
| `sections/HeroSlider.astro` | No (full-bleed `<section>`, custom height) | 2 |
| `sections/WelcomeIntro.astro` | Yes (`bg="white"`) | 3 |
| `sections/BannerStack.astro` | Yes (`bg="white"`) — single component owning the 2×3 banner grid | 4 |
| `sections/FeaturedProducts.astro` | Yes (`bg="shade"`) — heading + paragraph + 3-up grid combined | 5 |
| `sections/VisitUs.astro` | Yes (`bg="white"`) — heading + copy + image | 6 |
| `SiteFooter.astro` | No (full-bleed `<footer>`, dark bg, custom padding) | 7 + 8 |

The shared `Section.astro` wrapper (`apps/web/src/components/Section.astro`) handles `max-w-7xl`, horizontal padding, and vertical rhythm so every ported section stays visually consistent.

## 6. Next-step prompt (paste per section)

Use one section per turn. Paste **verbatim**, replacing `<SECTION_NAME>` and `<HTML_LINE_RANGE>`:

> Port the `<SECTION_NAME>` section from the reference HTML into `apps/web/src/components/sections/<ComponentName>.astro`.
>
> - Reference HTML: `~/Work/practice/floreia/Floreia.com - a sustainable fashion manufacturer in the Philippines.html`, lines `<HTML_LINE_RANGE>`.
> - Use the asset mapping in `apps/web/PORTING.md` §3. Copy the referenced source files from `~/Work/practice/floreia/Floreia.com - a sustainable fashion manufacturer in the Philippines_files/` to `apps/web/public/images/` using the kebab-case target names from the table before referencing them.
> - Use the shared `Section` wrapper (`apps/web/src/components/Section.astro`) per the disposition in §5. For full-bleed sections, render `<section>`/`<header>`/`<footer>` directly.
> - Tailwind v4 utilities only — reuse theme tokens (`text-accent`, `bg-forest`, `text-shade`, `font-sans`, etc.). No new colors, no inline `style=`, no new component libs.
> - All `<img>` tags: `loading="lazy"` (or `eager` + `fetchpriority="high"` for above-the-fold), `decoding="async"`, explicit `width`/`height`, descriptive `alt`. Use native lazy loading — no lazysizes.
> - Replace any jQuery / slick / lightbox behavior with vanilla JS in `<script is:inline>` only if the interaction is essential.
> - Update `apps/web/src/pages/index.astro` to import and render the new component in the correct position relative to already-ported sections.
> - Run `cd apps/web && bun run build` and report any errors. Do not move on to another section in the same turn.
