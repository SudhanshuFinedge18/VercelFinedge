## Goal

`src/routes/index.tsx` is 5,267 lines but `HomePage` only renders 10 sections. The file still carries old layout experiments, hidden bionic-stage variants, unused outcome visuals, and an alternate `OperatingModel` fold — all dead code in the rendered HTML. Strip the file down to what's actually shipped, and tighten heading semantics.

## Sections to keep (the live homepage)

These are the only components reachable from `HomePage` (lines 127–169):

```text
HomePage
├── Hero                 → AnimatedCounter, RotatingWords, HeroAura, ROTATING_WORDS
├── ProblemSection
├── BionicAIModelSection → BionicAICore, BionicIntelCard, BionicSysCard
├── ProofIntroSection
├── RecognitionsMarquee  → RECOGNITIONS
├── GoogleReviewsSection → ReviewsCarousel, ReviewCard, GOOGLE_REVIEWS
├── IndustryLeadersSection → INDUSTRY_LEADERS
├── FeaturedInStrip      → FEATURED_IN
├── TrustCredentialsSection
└── FinalCTA
```

Everything else in the file is unreferenced from `HomePage` and gets removed.

## Code to delete

All the following are defined but never reached from `HomePage` (verified by grep — each is used only by other unused functions or not at all):

| Lines | Symbol(s) |
|---|---|
| 615–771 | `Reveal`, `BIONIC_LAYERS`, `BIONIC_OUTCOMES`, `BionicIcon`, `OutcomeIcon` |
| 773–1221 | `BionicCore`, `BionicModuleCard`, `EcosystemBackground`, `OrbitalCore` |
| 2120–2276 | `BionicPillarCard`, `BionicRelationshipCard`, `BionicPlatformCard` |
| 2277–2767 | `OperatingModel`, `ValuePropositionStrip` (stop before `RECOGNITIONS` at 2768) |
| 2849–2981 | `BionicCard`, `BionicCoreOrb` |
| 2982–4343 | `BionicCenter`, `humanColor`/`structuredColor`/`intelColor`, `OutcomeFoundation`, `BionicStage`, `StageStep`, `StageLabel`, `StageNode`, `CoreOrb`, `BionicPanel`, `shadeColor`, `OUTCOME_ACCENTS`, `OutcomePillars`, `OutcomeCard`, `OutcomeVisualConcentric`, `OutcomeVisualMesh`, `OutcomeVisualHorizon`, `WhoFor`, `ProofTrust`, `FromTheDesk` (stop before `FinalCTA` at 4344) |
| 4398–4425 | `SectionLead` (only consumed by the three deleted "Trust/WhoFor/FromTheDesk" sections) |

After deletion the file should shrink from ~5,267 lines to roughly ~3,000 lines, with no orphan headings/H2s/H3s sitting in unused JSX trees.

## Imports + types cleanup

After removing the blocks above:
- Walk the import list at the top of the file and remove any icon / asset / type / hook imports that are now unreferenced (e.g. icons only used inside `OperatingModel` or `BionicStage`, asset JSONs only consumed by removed visuals). Use a grep for each import to verify zero remaining uses before removing.
- Remove any type aliases (e.g. `OutcomeAccent`, `LeaderQuote` is still used — keep it) that only the deleted code references.
- Keep the four assets imported at lines 4479–4482 (used by `GOOGLE_REVIEWS`).

## Heading hierarchy fix

After deletion the rendered DOM has exactly one `<h1>` (Hero, line 184). Audit the surviving section headings and make this adjustment:

- **`RecognitionsMarquee`** (line 2807): currently `<h3>` but it's the only heading of its section. Promote to `<h2>` so each visible section has a top-level `<h2>`. Keep all classes/styling identical.

Other visible sections already have correct `<h2>` section heads (`FeaturedInStrip`, `BionicAIModelSection`, `GoogleReviewsSection`, `IndustryLeadersSection`, `TrustCredentialsSection`, `FinalCTA`) and properly nested `<h3>` sub-items. `ProofIntroSection` is intentionally a transitional paragraph between folds (no heading) — leave as-is.

Final hierarchy after cleanup:

```text
h1  Hero headline
  h2  FeaturedInStrip
  h2  BionicAIModelSection
    h3  hub roles (Client / Investment Manager)
    h3  intelligence-card titles
  h2  RecognitionsMarquee  ← promoted from h3
  h2  GoogleReviewsSection
  h2  IndustryLeadersSection
  h2  FeaturedInStrip metrics  (already h2)
  h2  TrustCredentialsSection
  h2  FinalCTA
```

## Out of scope

- No copy, color, animation, or layout changes to the surviving sections.
- No changes to `HomePage`'s render order or the `bionicReady` gate.
- No edits to other route files, shared components, or styles.

## Verification

After the edit, confirm:
1. `rg -n "<h1" src/routes/index.tsx` returns exactly one match (line in `Hero`).
2. `rg -n "^function " src/routes/index.tsx` lists only the functions in the "Sections to keep" tree above (plus their leaf helpers).
3. The preview at `/` renders identically — Hero, Problem, Bionic AI Model, Proof intro, Recognitions marquee, Google reviews, Industry leaders, Featured-in metrics, Trust credentials, Final CTA — with no console errors.
