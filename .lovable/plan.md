
## Goal

Clean up homepage JSON-LD. Today `src/routes/index.tsx` ships three overlapping blocks:

1. Route `head.scripts` → `Organization` (lines 53–85)
2. Route `head.scripts` → `WebSite` (lines 86–94)
3. `GoogleReviewsSection` → a second `Organization` with `aggregateRating` + `review[]` (lines 1804–1828)

Plus inline microdata on the reviews section. Two `Organization` blocks on the same URL = duplicate entity. We will replace them with **one canonical `FinancialService` entity** (which is a subclass of `Organization`, so Google treats it as both) referenced by a stable `@id`, plus a `WebSite` block, and let the reviews block reference the same `@id` instead of redeclaring the org.

Canonical `@id`: `https://www.finedge.in/#organization`

All schemas below are what will be injected. Please review the values before I implement.

---

## Schema 1 — FinancialService (canonical entity, replaces both `Organization` blocks)

Lives in `Route.head.scripts` on the home route. Site-wide pages should reference this same `@id`.

```json
{
  "@context": "https://schema.org",
  "@type": "FinancialService",
  "@id": "https://www.finedge.in/#organization",
  "name": "FinEdge",
  "legalName": "Financial Edge Fintech Pvt. Ltd.",
  "url": "https://www.finedge.in/",
  "logo": "https://www.finedge.in/webapp_assets/images/logo.png",
  "image": "https://www.finedge.in/webapp_assets/images/logo.png",
  "description": "Human Expertise + AI Intelligence + Technology Infrastructure for goal-based, long-term investing.",
  "foundingDate": "2011",
  "email": "info@finedge.in",
  "telephone": "+91-124-6619500",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Plot no. 14, 3rd Floor, Sector – 44",
    "addressLocality": "Gurugram",
    "addressRegion": "Haryana",
    "postalCode": "122003",
    "addressCountry": "IN"
  },
  "contactPoint": [{
    "@type": "ContactPoint",
    "telephone": "+91-124-6619500",
    "email": "info@finedge.in",
    "contactType": "customer service",
    "areaServed": "IN",
    "availableLanguage": ["en", "hi"]
  }],
  "founder": [
    { "@type": "Person", "name": "Harsh Gahlaut", "jobTitle": "CEO" },
    { "@type": "Person", "name": "Mayank Bhatnagar", "jobTitle": "COO" }
  ],
  "identifier": {
    "@type": "PropertyValue",
    "propertyID": "AMFI ARN",
    "value": "83676"
  },
  "areaServed": "IN",
  "sameAs": [
    "https://www.linkedin.com/company/finedge-official/",
    "https://www.youtube.com/channel/UCMckWMenhy2YDvaT3r8Le9A",
    "https://www.instagram.com/finedge_official/",
    "https://www.facebook.com/FinEdgeOfficial/",
    "https://twitter.com/FinEdgeOfficial"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "FinEdge Services",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Goal Based Investing" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Investment Planning" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Retirement Planning" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Portfolio Review" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Child's Education Planning" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "SIP Investing" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "NRI Investing" } }
    ]
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.7",
    "reviewCount": "2000",
    "bestRating": "5",
    "worstRating": "1"
  }
}
```

Notes:
- `FinancialService` is a subtype of `Organization`, so a single block covers both schema requests (no need for a separate `Organization` node — that's what was causing the duplicate). If you'd rather have two distinct nodes (one `Organization` + one `FinancialService`), say the word and I'll split them with separate `@id`s.
- `aggregateRating` is attached to the canonical entity (the standard place Google looks). The reviews block below references the same `@id` instead of redeclaring it.

---

## Schema 2 — WebSite (kept, unchanged in spirit, tightened)

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.finedge.in/#website",
  "url": "https://www.finedge.in/",
  "name": "FinEdge",
  "publisher": { "@id": "https://www.finedge.in/#organization" }
}
```

---

## Schema 3 — Reviews block (rendered inside `GoogleReviewsSection`)

Replaces the current second `Organization` block. References the canonical `@id` so we don't create a third entity.

```json
{
  "@context": "https://schema.org",
  "@id": "https://www.finedge.in/#organization",
  "@type": "FinancialService",
  "review": [
    {
      "@type": "Review",
      "author": { "@type": "Person", "name": "<reviewer name>" },
      "reviewBody": "<review body>",
      "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
      "publisher": { "@type": "Organization", "name": "Google" }
    }
    // …one entry per item in GOOGLE_REVIEWS (Anil Raina, Biswajeet, Dilnawaz Khan,
    // Manmohan, Preminda, Rahul Kumar Ranjan, BalKrishna Kulkarni, etc.)
  ]
}
```

`aggregateRating` is intentionally NOT repeated here — it lives on the canonical entity (Schema 1) to avoid duplicate `AggregateRating` nodes for the same `@id`.

---

## Implementation steps (after you approve the schemas above)

1. In `src/routes/index.tsx` `Route.head.scripts`, replace the existing `Organization` script (lines 53–85) with **Schema 1 (FinancialService)** verbatim, and update the `WebSite` script (lines 86–94) to **Schema 2**.
2. In `GoogleReviewsSection` (around line 1804), replace the inline `jsonLd` object with **Schema 3** (same `@id`, only `review[]`).
3. Leave the existing inline microdata (`itemScope` / `itemProp`) untouched — it's a secondary signal and doesn't conflict.
4. No other files change. Other routes already render their own `head` and can adopt `{ "@id": "https://www.finedge.in/#organization" }` references in a later pass if you want full site-wide consistency.

## Open questions before I build

1. Confirm legal name suffix: the doc says **"Financial Edge Fintech Pvt. Ltd."** — current code has **"… Private Ltd."** I'll standardize on **"Financial Edge Fintech Pvt. Ltd."** unless you prefer the long form.
2. Address city: the brief says "Gurgaon"; I've used "Gurugram" (official name) with `addressRegion: "Haryana"`. OK to keep, or revert to "Gurgaon"?
3. Founding: brief says year **2011** only. Current code had `2011-10`. I'll use `"2011"` unless you have the exact month.
4. Want me to also add the **canonical `@id` reference** to the schemas on `/services`, `/why-finedge`, `/success-stories`, `/careers` in the same pass, or keep this homepage-only?
