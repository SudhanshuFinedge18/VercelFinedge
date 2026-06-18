The hero trade-off cards on `/why-finedge` currently rely on a React `cardsVisible` state (set via `setTimeout` in `useEffect`) to control their `opacity` and `animation` styles. If JavaScript is disabled or fails, the cards remain invisible.

## Change

In `src/routes/why-finedge.tsx`, within the `WhyFinEdgeHero` component:

1. **Remove `cardsVisible` state and `cardsRef`** — delete `const [cardsVisible, setCardsVisible] = useState(false)`, `const cardsRef = useRef<...>(null)`, and the `useEffect` that sets `cardsVisible` after 100 ms.
2. **Make card styles unconditional** — on each trade-off `<li>`, remove the inline `opacity: cardsVisible ? undefined : 0` and the conditional `animation` string. Apply `animation: "wf-card-in 700ms ${i * 200}ms cubic-bezier(0.22,1,0.36,1) both"` directly.
3. **Make connector line styles unconditional** — remove the `cardsVisible` ternary from the dashed connector line’s `transform` and `animation` props. Apply the animation directly.
4. **Preserve `prefers-reduced-motion` fallback** — the existing `@media (prefers-reduced-motion: reduce)` block already forces opacity to 1 and disables transforms, so no extra work needed.

## Outcome

- Trade-off cards and the dashed connector line are visible by default in rendered HTML.
- CSS animations still run as an enhancement when the page loads.
- No JavaScript is required for the content to become visible.
- Build will be verified after the edit.