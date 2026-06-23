
# FinEdge — CMS, Content & SEO Architecture Plan

This plan covers architecture only. No code will be written until you approve.

---

## 1. Where the CMS should live

**Recommendation: build the CMS inside this same Lovable project.**

Reasons:
- The public site and CMS share one database, one type system, one deploy, one auth layer — no cross-project sync, no stale caches, no CORS headaches.
- TanStack Start gives us SSR for the public site (critical for SEO/YMYL) and authenticated server functions for the admin panel in the same runtime.
- A separate project only makes sense if non-technical staff need a fully polished editor UI on day one. We can get 90% there with a clean internal admin under `/_authenticated/admin/*`.

Trade-off you should know: we are not building Sanity/Contentful. The admin will be a focused internal tool (forms, lists, rich-text editor, media uploads, preview). If you ever need multi-language workflows, editorial approvals across teams, or a marketing team of 10+ editors, we can later swap the DB layer for Sanity without rebuilding the public site.

---

## 2. Backend architecture

**Lovable Cloud (Supabase under the hood).** Already the native path for this stack.

- **Postgres** — all content tables, with RLS.
- **Auth** — admin login via Supabase Auth; roles in a separate `user_roles` table (admin, editor, seo_manager), checked with a `has_role()` security-definer function.
- **Storage** — buckets for `blog-images`, `client-stories`, `media-mentions`, `og-images`.
- **Server functions (TanStack `createServerFn`)** — all reads/writes; public reads use a narrow anon-policy publishable client, admin writes use `requireSupabaseAuth` + role check.
- **No Edge Functions** for app-internal logic. Webhooks (e.g. Ahrefs/Search Console later) go under `src/routes/api/public/*`.

---

## 3. CMS modules (content types)

| Module | Purpose | Public route |
|---|---|---|
| **Blog posts** | Future blogs (existing /blog stays untouched initially — see §5) | `/blog/$slug` (new ones) |
| **Landing pages** | SEO-only pages, not in nav | `/p/$slug` or custom path field |
| **Client stories** | Replaces hard-coded success stories | `/success-stories/$slug` |
| **FAQs** | Reusable Q&A blocks, taggable per page | embedded |
| **Media mentions** | Press logos + links | embedded on About / Why FinEdge |
| **Testimonials** | Short quotes with attribution | embedded |
| **Team members** | Bios for About page | embedded |
| **Global variables** | AUM, clients, cities, etc. | embedded everywhere |
| **Redirects** | Old URL → new URL mapping | server middleware |
| **SEO overrides** | Per-route meta, canonical, robots, JSON-LD, OG image | applied in `head()` |
| **Navigation** | Header/footer links (optional, low priority) | header/footer |
| **Media library** | Uploaded images with alt text | referenced everywhere |

---

## 4. Data model (high level)

```text
content_items          -- polymorphic base (id, type, slug, status, published_at, author_id, updated_at)
  └─ blog_posts        -- title, excerpt, body (rich text/MDX), cover_image_id, category, tags[], reading_time
  └─ landing_pages     -- title, path (custom), hero, sections (jsonb), cta
  └─ client_stories    -- name, role, summary, body, metrics, photo_id
  └─ faqs              -- question, answer, category, order, page_tags[]
  └─ media_mentions    -- outlet, title, url, logo_id, published_on
  └─ testimonials      -- quote, author, role, photo_id, page_tags[]
  └─ team_members      -- name, role, bio, photo_id, order

seo_meta               -- one row per route OR per content_item:
                          title, description, og_title, og_description,
                          og_image_id, canonical_url, robots (index/noindex),
                          json_ld (jsonb), updated_at
                          (route_path UNIQUE for static routes; content_item_id for dynamic)

redirects              -- from_path UNIQUE, to_path, status_code (301/302), enabled, hits, last_hit_at

global_variables       -- key UNIQUE, value (text), value_type (number/string/currency),
                          display_format, description, updated_at
                          e.g. aum_crore=8500, clients_served=12000, cities=120

media_assets           -- storage_path, alt_text, width, height, mime, caption, uploaded_by

user_roles             -- user_id, role enum('admin','editor','seo_manager')
audit_log              -- who changed what, when (for YMYL accountability)
```

RLS: public anon SELECT only on published rows + safe columns; all writes require `has_role('admin'|'editor')`. `seo_meta`/`redirects` writeable by `seo_manager` too.

---

## 5. Preserving existing `/blog` URLs (SEO continuity)

**Phase-in, don't cut over.** Existing blogs at `finedge.in/blog/...` keep their current URLs and current rendering until each one is migrated. Specifically:

1. **Audit current blog URLs** — export from Ahrefs/Search Console. Lock the slug list as canonical.
2. **Map every old URL** into the `redirects` table with `to_path = same path` initially (no-op), so we have full inventory.
3. **The new `/blog` index page** in this project will read from the CMS *and* render a static fallback list of legacy posts pointing at their current URLs.
4. **Per-post migration is opt-in.** When a post is recreated in the CMS, the legacy URL stays; new CMS version uses the *same* slug, same canonical, same H1, same meta. Only the rendering layer changes.
5. **301 redirects** only for URLs that genuinely change (rare). Avoid bulk redirects — every redirect hop costs ranking.
6. **Sitemap** becomes dynamic (`src/routes/sitemap[.]xml.ts`) and includes both static routes and all published CMS rows.
7. **Internal linking preserved** — homepage, About, Why FinEdge, footer keep linking to existing high-authority blog URLs.

Net effect: no URL changes on day one, no crawl-path breakage, blogs continue to drive authority.

---

## 6. Template-controlled vs CMS-controlled

Keep template-controlled (code) for now:
- Homepage hero, navigation structure, footer layout, About narrative, Why FinEdge fold structure, Services page structure, design system.

Make CMS-controlled:
- All numbers/stats (via `global_variables`)
- Client stories list and detail pages
- Blog posts (new ones)
- FAQs, testimonials, media mentions, team bios
- Per-route SEO meta and OG images
- Redirects
- Future landing pages

Rule of thumb: **layout & narrative = code; facts, lists, and SEO = CMS.** This keeps the brand voice tight (per your workspace knowledge: trust > flexibility) while letting marketing edit safely.

---

## 7. SEO management layer

Built as an admin module backed by `seo_meta` + `redirects`. Capabilities without dev help:

- Edit title, meta description, OG title/description, OG image (with upload + 1200×630 reminder)
- Edit canonical URL (default = self, overridable)
- Toggle `noindex` / `nofollow`
- Paste/edit JSON-LD (validated; templates for Article, FAQPage, Organization, BreadcrumbList, Review)
- Manage redirects (301/302, enable/disable, hit counter)
- Edit image alt text from the media library
- Bulk view: list every public route + which have missing meta/description/OG image (the "Ahrefs fix" view)
- Manual "Fix from Ahrefs" import: paste a CSV of issues → flagged in the admin queue

Implementation: `head()` in every route reads `seo_meta` for that route path (with code-level defaults as fallback). Redirects are applied in a TanStack server middleware that checks the table on incoming requests.

---

## 8. Global variables

Single `global_variables` table, keyed by short slug. Used via a `<Stat var="aum_crore" />` component (SSR-rendered from a cached server fn). One edit in admin → reflects on homepage, About, Why FinEdge, footer trust strip, etc. Cache for 60s server-side so edits go live within a minute.

---

## 9. Implementation sequence

**Phase 0 — Foundations (do first)**
1. Enable Lovable Cloud.
2. Create `user_roles`, `has_role()`, audit_log, admin auth gate under `_authenticated/admin/*`.
3. Build `global_variables` + `<Stat />` component. Migrate existing hard-coded numbers. *(Highest ROI, lowest risk.)*
4. Build `redirects` table + middleware + dynamic `sitemap.xml` + `robots.txt`.
5. Build `seo_meta` table + admin UI + wire into every existing route's `head()`.

**Phase 1 — Content modules**
6. Media library (storage + alt text).
7. Client stories module → migrate hard-coded `success-stories.*` into CMS.
8. FAQs, testimonials, media mentions, team members.

**Phase 2 — Blog & landing pages**
9. Blog posts module with rich-text editor + draft/preview.
10. Landing pages module with section-based composer.
11. Migrate legacy blogs opt-in, preserving slugs.

**Phase 3 — Hardening**
12. Audit log UI, role management UI, Ahrefs CSV import, JSON-LD validators, broken-link checker.

---

## 10. Risks to avoid

- **Bulk URL changes during migration** — biggest SEO risk. Don't.
- **Replacing existing blogs before the new system is proven** — keep both running in parallel.
- **Auto-generating JSON-LD** — your workspace knowledge explicitly forbids this. We provide templates, editor reviews each one.
- **Storing roles on profiles table** — privilege escalation risk; use separate `user_roles`.
- **Hardcoding service-role keys or running admin client in loaders** — server fns only.
- **`og:image` on `__root.tsx`** — overrides every leaf. Leaf routes only.
- **Hash-anchor "pages"** — every shareable section must be its own route (already the pattern here).
- **Putting too much in the CMS too early** — narrative pages stay in code so brand voice doesn't drift.
- **Skipping the audit log** — YMYL category; every content change must be attributable.
- **Caching too aggressively on stats** — 60s is a good ceiling; longer and edits feel broken.

---

## What I need from you to proceed

1. Approve this architecture.
2. Confirm Lovable Cloud is OK to enable.
3. Confirm Phase 0 order (Foundations → Global vars → Redirects/Sitemap → SEO meta) before any content modules.

Once approved I'll start with Phase 0, step 1.
