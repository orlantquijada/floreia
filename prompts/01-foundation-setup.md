# Foundation Setup Prompt

Paste into a fresh Claude session. Run **once** before porting any sections.

---

We're porting a static reference site into an Astro + Tailwind v4 project.

Reference files:

- HTML: `~/Work/practice/floreia/Floreia.com - a sustainable fashion manufacturer in the Philippines.html`
- Assets: `~/Work/practice/floreia/Floreia.com - a sustainable fashion manufacturer in the Philippines_files/`

Target project:

- Root: `~/Work/floreia`
- Web app: `apps/web` (Astro)
- Pages: `apps/web/src/pages/`
- Layouts: `apps/web/src/layouts/`
- Global CSS: `apps/web/src/styles/global.css`
- Static assets: `apps/web/public/`
- Theme tokens already defined in `global.css` (`--color-accent #b9a16b`, `--color-forest #19322f`, `--color-dark #282828`, `--color-body #686868`, `--color-shade #f8f8f8`, `--color-subtle #eee`, font Jost via `--font-jost`)

Goal of this setup turn: prepare the project to receive section-by-section ports of the reference HTML. **Do NOT port any sections yet.**

Tasks:

1. Read the reference HTML and list every distinct section/block (header, hero slider, intro, material innovation, our story, products grid, shows, visit/contact, footer, etc.). Output the list with line ranges in the HTML.

2. Inventory referenced fonts, icon libraries, and any inline scripts the reference relies on (e.g. lazysizes, jQuery sliders). Decide for each: (a) replace with Tailwind/native, (b) keep as vanilla JS in `<script is:inline>`, (c) drop entirely. Do not install heavy WordPress runtime libs.

3. Inventory image assets actually referenced by the visible page (ignore the porn-spam hidden divs in the footer). Build a mapping table: `_files/<source>.jpg` → `apps/web/public/images/<kebab-name>.jpg`. Do not copy yet — just produce the table.

4. Extend theme tokens in `global.css` ONLY if the reference uses colors/fonts not already covered. Inspect the HTML's inline styles and stylesheet for hex values; flag any net-new ones.

5. Create a component split plan: which sections become standalone `.astro` components under `apps/web/src/components/sections/` vs. stay inline in `index.astro`. Default: each top-level section gets its own file.

6. Create a `Section.astro` wrapper component at `apps/web/src/components/Section.astro` with props `{ id?: string; bg?: "white" | "shade" | "forest"; class?: string }` that renders `<section id={id} class={cn(bgClass, className)}><div class="mx-auto max-w-7xl px-6 py-24">{slot}</div></section>`. Reuse for every ported section so spacing/width stay consistent.

7. Create `apps/web/src/components/sections/.gitkeep` (empty dir for upcoming section components).

8. Output a short README at `apps/web/PORTING.md` documenting:
   - The section list from step 1
   - The asset mapping table from step 3
   - The component split plan from step 5
   - The exact next-step prompt I should paste to port one section at a time

Do NOT port sections in this turn. Do NOT modify `index.astro` beyond what's required to import the `Section` wrapper if you use it. Run `pnpm --filter web build` at the end to confirm nothing broke.
