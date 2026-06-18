## Goal
Auto-cascade the 6 "How The Journey Works" boxes on the Services page: start all closed, open box 1, then box 2 (box 1 stays open), continuing through box 6 at ~3s intervals. Run once on page load. Hover pauses the sequence; removing the cursor resumes from where it left off.

## Changes (all in `src/routes/services.tsx`)

1. **Lift state to the parent of both `JourneyRow`s**
   - Replace each row's local `activeIndex` with a shared `openIndices: Set<number>` (indices 0–5 spanning both rows) owned by the parent section.
   - Pass `openIndices` + a hover handler down to both `JourneyRow`s, which pass to each box.

2. **Change box "active" semantics**
   - `isActive` becomes `openIndices.has(globalIdx)` instead of `activeIndex === i`.
   - Removes the current exclusive behavior so previously opened boxes stay open.

3. **Auto-play controller (parent)**
   - `useEffect` with a recursive `setTimeout` (3000ms) that adds the next index to the set.
   - State: `nextIndex` (0 → 6), `isPaused` (boolean), `hasCompleted` (boolean, prevents re-run).
   - Stops once `nextIndex === 6`. Does not loop.
   - Start trigger: on mount (after a small initial delay, e.g. 400ms, so the section is visible before box 1 pops).
   - Optional polish: gate start with an `IntersectionObserver` so the cascade begins when the section enters the viewport rather than on raw mount — confirm if you want this or pure on-load.

4. **Hover pause/resume**
   - `onMouseEnter` on any box → `setIsPaused(true)` (clears the pending timeout).
   - `onMouseLeave` → `setIsPaused(false)` (re-arms the timeout for the next index).
   - Hover does NOT open a box ahead of schedule; it only freezes progression. Already-open boxes remain open.

5. **Accessibility / reduced motion**
   - Respect `prefers-reduced-motion: reduce` → open all 6 immediately, skip the cascade.

## Out of scope
- No visual / layout / copy changes to the boxes themselves.
- No change to the two-row grid structure (still two `JourneyRow`s rendered, just sharing state).

## Open question
- Trigger timing: start cascade **on mount** (simple) or **when the section scrolls into view** (better UX if the section is below the fold)? Default: on mount per your "on page load" wording.
