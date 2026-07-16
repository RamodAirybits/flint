
# FLINT — Build Roadmap

A premium, John Deere-structured industrial site with Tesla-grade storytelling. Light mode default, dark mode toggle, FLINT Orange (#FF6A00) accent. Building across multiple turns so each phase ships polished, not rushed.

## Step 1 — Foundation (this turn)

- Enable Lovable Cloud (backend for quotes, dealers, inquiries — used later).
- Design system in `src/styles.css`: light + dark palettes exactly as specced, semantic tokens, FLINT Orange, industrial grid textures, type scale (display + body pair), motion tokens.
- Theme provider + animated toggle, persisted to `localStorage`, light default.
- Sticky navbar with full **Products mega menu** (all 7 categories + sub-categories, category imagery, hover animations).
- Right-side: search trigger, theme toggle, Request Quote CTA.
- Homepage:
  - Cinematic video hero ("POWERING INDUSTRY. DRIVING PERFORMANCE.").
  - Featured product categories — large horizontal cards with 3D tilt + parallax.
  - Engineering / stats strip, industries served, CTA band, footer.
- Routing scaffold for every category page (stubs so nav works).
- One dummy product image used everywhere (you'll swap real ones in later).

## Step 2 — Air Compressors flagship (next turn)

- `/products/air-compressors` category landing: hero, "What is an air compressor?" with animated illustration, applications grid, models listing with filters + grid/list toggle + sort + compare checkboxes.
- 5 model detail pages (`flint-fc-25`, `fc-50`, `fs-75`, `fs-100`, `fo-150`) with hero, specs table, features, applications, downloads, related models, sticky quote CTA.
- Product comparison tool (`/compare`) — side-by-side parameters.
- **Three.js scene** on `/technology/air-compressors`: rotating compressor, exploded view on scroll, airflow visualization, hotspots.

## Step 3 — Other category pages

- Pressure Washers, Vacuum Cleaners, Hoists, Welding Plants, Chain Saws, Material Handling. Each: hero, explainer, applications, models, specs, FAQs, related, quote CTA. Same template, category-specific copy.

## Step 4 — Industries, Solutions, Technology, About, Projects

- Industries pages (Manufacturing, Automotive, Construction, etc.).
- About Us, Projects/case studies, Technology overview.

## Step 5 — Support + Dealers + Contact + Backend wiring

- Support hub: manuals, brochures, FAQs, warranty, service requests, spare parts.
- Dealer locator with interactive map (Leaflet/MapLibre — Worker-safe).
- Contact + Request Quote forms wired to Cloud (`quote_requests`, `service_requests`, `dealers`, `inquiries` tables with RLS).
- Wishlist + inquiry inbox.

## Step 6 — Polish pass

- SEO (per-route head, sitemap.xml, robots.txt, JSON-LD for products).
- Lazy loading, image optimization, lighthouse pass.
- Multi-language scaffolding (i18n keys, EN only shipped).
- Final motion pass, accessibility sweep.

## Technical notes

- Stack: TanStack Start, Tailwind v4, Framer Motion, Three.js (Step 2 only), Lovable Cloud (Supabase under the hood).
- Theme via `class="dark"` on `<html>`, `@custom-variant dark`, tokens defined in `:root` + `.dark`.
- All product/dealer data starts as typed TS in `src/data/` then migrates to Cloud tables in Step 5 so the UI keeps working throughout.
- Dummy image: one industrial compressor render generated now, reused across all products until you upload real ones.

Approve and I'll start Step 1 immediately.
