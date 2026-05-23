# Per-Section Port Prompt

Paste into a fresh Claude session **once per section**. Fill in the section name on the marked line.

---

Port ONE section from the reference HTML into the Astro project. Do not touch other sections.

**Section to port:** `<FILL IN — e.g. "Material Innovation" or HTML line range 380-440>`

Reference:

- HTML: `~/Work/practice/floreia/Floreia.com - a sustainable fashion manufacturer in the Philippines.html`
- Assets: `~/Work/practice/floreia/Floreia.com - a sustainable fashion manufacturer in the Philippines_files/`
- Section list + asset map: `apps/web/PORTING.md`

Steps:

1. Read the section in the reference HTML. Extract: visible text (copy verbatim), image sources, headings, CTAs, layout (cols, alignment, spacing), and any inline JS behavior (slider, accordion, hover).

2. From `PORTING.md` asset map, copy the images this section needs from `_files/` to `apps/web/public/images/<kebab-name>.<ext>`. Use the largest variant; let CSS scale. Drop WordPress size suffixes (`-1024x683`, `-scaled`).

3. Create `apps/web/src/components/sections/<KebabName>.astro`. Use the `Section.astro` wrapper for outer spacing. Use existing theme tokens (`bg-forest`, `text-accent`, `text-dark`, `text-body`, `text-shade`, `font-serif`, `font-sans`). Use Tailwind utilities only. Strip ALL WordPress classes (`et-`, `wp-block-`, `vc_`, `has-*-color`, `is-layout-*`).

4. For interactive bits (sliders, toggles): write minimal vanilla JS inside `<script is:inline>` at the bottom of the component. Do not pull in jQuery, Owl Carousel, or other reference-site libs.

5. Import + render the new component in `apps/web/src/pages/index.astro` at the correct position relative to already-ported sections. Remove any inline markup that the new component replaces.

6. Match the reference visually: typography weights, letter-spacing on uppercase headings (`tracking-widest` or `tracking-[0.2em]`), gold accent on links/CTAs, 24px content padding, max-w-7xl, generous vertical rhythm (py-20 / py-24).

7. Run `bun run --filter web build`. Fix any errors. Report:
   - Files created
   - Files modified
   - Assets copied
   - Any reference detail you intentionally dropped (e.g. WordPress-only animations) with one-line reason

8. Do NOT port the next section. Stop after this one so I can review.
