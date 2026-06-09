Remove the curved scroll-transition arc (`BionicArcTransition`) that currently sits between Fold 2 (Problem section) and the Bionic Model section.

**What will change**
- Delete the `<BionicArcTransition />` line from `HomePage` in `src/routes/index.tsx`.
- Delete the entire `BionicArcTransition` component function (lines ~520–642) from the same file.
- No other UI sections, animations, or layout will be affected. The Bionic Model section will follow the Problem section directly.

**Why this is safe**
- `BionicArcTransition` is self-contained and only referenced once in `HomePage`.
- Its CSS animations are inline; there are no shared global styles that would break other parts of the page.