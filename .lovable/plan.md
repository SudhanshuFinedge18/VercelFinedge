## Add WebPage + BreadcrumbList JSON-LD to Why FinEdge

Add two JSON-LD scripts to the `head()` in `src/routes/why-finedge.tsx` via a `scripts` array. Reference the existing site-wide `FinancialService` entity (already defined in `src/routes/index.tsx` with `@id: "https://www.finedge.in/#organization"`) — do NOT redefine it.

### Edit: `src/routes/why-finedge.tsx`

Add `scripts: [...]` to the `head()` return alongside existing `meta` and `links`:

**1. WebPage schema** (uses final title, canonical, meta description; linked to site org via `isPartOf`/`about`/`publisher`):

```json
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.finedge.in/why-finedge#webpage",
  "url": "https://www.finedge.in/why-finedge",
  "name": "Why Choose FinEdge for Investment Planning in India",
  "description": "Explore how FinEdge supports investors with investment planning, portfolio review, SIP planning, and long-term wealth creation.",
  "isPartOf": { "@id": "https://www.finedge.in/#website" },
  "about": { "@id": "https://www.finedge.in/#organization" },
  "publisher": { "@id": "https://www.finedge.in/#organization" },
  "inLanguage": "en-IN"
}
```

**2. BreadcrumbList schema** (Home → Why FinEdge):

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.finedge.in/" },
    { "@type": "ListItem", "position": 2, "name": "Why FinEdge", "item": "https://www.finedge.in/why-finedge" }
  ]
}
```

Both injected as `{ type: "application/ld+json", children: JSON.stringify(...) }` entries in the route's `head().scripts`. No changes to root or other files — the Organization/FinancialService entity already exists site-wide and is referenced via `@id`.