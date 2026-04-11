# Phase 3: GSAP Performance Pass - Context

**Gathered:** 2026-04-10
**Status:** Ready for planning
**Source:** /gsd-discuss-phase 3

<domain>
## Phase Boundary

Make scrub animations objectively smooth on 390px devices by removing expensive CSS properties from the scroll animation path. Three specific implementation decisions were discussed and locked. The phase covers `ManifestoSection.jsx` and `FooterSection.jsx` — the two components with scroll-driven animations.

**Note:** Codebase scan confirmed that most REQ-04 acceptance criteria are already implemented from prior phase work:
- Manifesto mobile path uses `opacity` only (no `y` scrub) ✓
- Footer mobile path uses `opacity` only (no `y`/`rotate`) ✓
- `willChange` applied pre-init on animated targets ✓
- Mobile `scrub` values at 0.4 (≤ 0.5) ✓

This phase focuses on the **three remaining gaps** identified during discussion.

</domain>

<decisions>
## Implementation Decisions

### D-01 · Replace `requestAnimationFrame` with `gsap.delayedCall(0, fn)` in ManifestoSection

**File:** `src/components/ManifestoSection.jsx`

**Current code (line 42):**
```js
requestAnimationFrame(() => {
  // line-grouping via offsetTop reads
  // ScrollTrigger creation
})
```

**Required change:** Replace the `requestAnimationFrame` wrapper with `gsap.delayedCall(0, fn)`:
```js
gsap.delayedCall(0, () => {
  // line-grouping via offsetTop reads
  // ScrollTrigger creation
})
```

**Rationale:** The rAF defers layout reads (offsetTop) to avoid a forced reflow — that intent is preserved. But `requestAnimationFrame` is async-outside-GSAP's-scheduler, which means ScrollTrigger instances register one frame outside of GSAP's internal tick. `gsap.delayedCall(0, fn)` achieves the same one-tick defer entirely within GSAP's scheduler, eliminating the async nesting risk (potential double-pump with ScrollTrigger's own RAF loop).

### D-02 · Replace `onComplete` will-change cleanup with `onLeave`/`onLeaveBack` in ScrollTrigger

**Files:** `src/components/ManifestoSection.jsx`, `src/components/FooterSection.jsx`

**Current pattern (fires unreliably on scrub animations):**
```js
onComplete: () => {
  el.style.willChange = 'auto'
}
```

**Required change:** Move cleanup into `ScrollTrigger` callbacks:
```js
scrollTrigger: {
  trigger: ...,
  start: ...,
  end: ...,
  scrub: 0.4,
  onLeave: () => {
    // element scrolled past — animation done, release layer
    el.style.willChange = 'auto'
  },
  onLeaveBack: () => {
    // element scrolled back above — animation reversed, release layer
    el.style.willChange = 'auto'
  },
}
```

**Rationale:** `onComplete` does not reliably fire on scrub-based tweens — they freeze at their final value rather than completing a tween lifecycle. Using `onLeave`/`onLeaveBack` ties cleanup precisely to when the element exits the ScrollTrigger window, ensuring compositor layers are released when no longer needed. Apply to all scrub triggers in both files.

### D-03 · Gate Footer ticker with ScrollTrigger `toggleActions`

**File:** `src/components/FooterSection.jsx`

**Current code (always running):**
```js
gsap.to('.ticker-inner', {
  xPercent: -50,
  repeat: -1,
  duration: 20,
  ease: "none",
})
```

**Required change:** Capture the tween in a variable and control it via a ScrollTrigger:
```js
const tickerTween = gsap.to('.ticker-inner', {
  xPercent: -50,
  repeat: -1,
  duration: 20,
  ease: "none",
  paused: true,  // start paused — ScrollTrigger controls playback
});

ScrollTrigger.create({
  trigger: sectionRef.current,
  start: 'top bottom',   // footer enters viewport bottom
  end: 'bottom top',     // footer exits viewport top
  toggleActions: 'play pause resume pause',
  onToggle: (self) => {
    self.isActive ? tickerTween.play() : tickerTween.pause();
  },
});
```

**Alternative compact form (if toggleActions alone suffices):**
```js
gsap.to('.ticker-inner', {
  xPercent: -50,
  repeat: -1,
  duration: 20,
  ease: "none",
  scrollTrigger: {
    trigger: sectionRef.current,
    start: 'top bottom',
    end: 'bottom top',
    toggleActions: 'play pause resume pause',
  },
});
```

**Rationale:** The ticker runs an infinite transform loop even when the footer is completely off-screen. Gating it with `toggleActions: "play pause resume pause"` ties playback entirely to footer viewport visibility within GSAP's own scheduler — no separate IntersectionObserver needed. Reduces unnecessary compositing work on mobile when the user is at the top of the page.

### the agent's Discretion

- Whether to use `onLeave`/`onLeaveBack` on each individual line trigger (Manifesto has multiple per line) or on a single parent trigger for the section — use whichever is cleaner given the existing trigger structure
- Exact `start`/`end` values for the ticker's ScrollTrigger gate — tune to match when the footer is realistically visible
- Whether `scrub` values need further tuning beyond current 0.4 — only adjust if testing reveals jank; 0.4 already meets REQ-04's ≤ 0.5 requirement

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Primary Source Files
- `src/components/ManifestoSection.jsx` — Contains rAF + willChange + scrub patterns to be changed (D-01, D-02)
- `src/components/FooterSection.jsx` — Contains ticker tween + willChange + scrub patterns to be changed (D-02, D-03)

### Planning Context
- `.planning/REQUIREMENTS.md` — REQ-04 acceptance criteria (the standard to verify against)
- `.planning/ROADMAP.md` — Phase 3 scope and success measures

### No external ADRs or specs — requirements fully captured in decisions above

</canonical_refs>

<specifics>
## Specific Ideas

- `gsap.delayedCall(0, fn)` is the canonical GSAP replacement for `requestAnimationFrame` when you need a one-tick defer within GSAP's scheduler
- On scrub animations, `onLeave` fires when scroll position crosses the `end` marker going forward; `onLeaveBack` fires when it crosses `start` going backward — both are correct cleanup points
- The ticker `toggleActions: "play pause resume pause"` maps to: [onEnter, onLeave, onEnterBack, onLeaveBack] — "play" on enter, "pause" on leave (both directions)

</specifics>

<deferred>
## Deferred Ideas

- Full Lighthouse performance audit — out of scope per REQUIREMENTS.md (separate audit phase)
- Debouncing resize handlers — noted in CONCERNS.md but not part of REQ-04 scope
- WorksSection or HeroSection animation audit — no scrub animations identified there, out of Phase 3 scope

</deferred>

---

*Phase: 03-gsap-performance-pass*
*Context gathered: 2026-04-10 via /gsd-discuss-phase 3*
