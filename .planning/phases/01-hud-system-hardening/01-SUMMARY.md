# Phase 1 Summary — HUD System Hardening

**Completed:** 2026-04-08
**Status:** ✅ Done

---

## What Was Built

### Plan 01-01 — HUD Scroll-Hide & Telemetry Hardening

**Problem solved:** The `baseVisibility` React state object was applying `opacity` as an inline style on every HUD element. Inline styles have higher CSS specificity than GSAP-set styles, causing React re-renders to override GSAP animations and leaving HUD elements stuck at `opacity: 0` after footer exit or rapid scrolling.

**Changes made to `HUD.jsx`:**
- Removed `baseVisibility` state object and all `style={baseVisibility}` props
- Added `hud-all-elements` class to all 4 HUD container divs (Status, Menu, VerticalText, Coords)
- Footer `IntersectionObserver` now fires `gsap.to('.hud-all-elements', ...)` directly
- Scroll-hide `ScrollTrigger` updated with `lastDir` direction debounce (prevents queuing multiple tweens on rapid direction changes)
- Changed `overwrite: true` → `overwrite: 'auto'` on all HUD tweens (smarter conflict resolution)
- Added `return () => st.kill()` cleanup for `matchMedia` revert
- Cursor follower migrated from `style={{ opacity, visibility }}` to conditional Tailwind classes

### Plan 01-02 — mix-blend-difference Legibility Audit

**Problem solved:** Orphaned `.hud-element` CSS block in `index.css` defined `mix-blend-mode: difference` and `color: var(--bg)`, but was never applied in JSX (HUD uses Tailwind `sharedClasses` instead). This dead code was a future maintenance hazard.

**Changes made to `index.css`:**
- Deleted `.hud-element` and `.hud-element a/div/span` CSS blocks (13 lines removed)
- Replaced with a comment explaining the active blend-mode approach

**Legibility audit results:**
- Hero (`bg-white`): ✅ inverts to black — legible
- Manifesto (`bg-transparent` → white body): ✅ legible
- Works (no bg → white body): ✅ legible
- Capabilities (`bg-[#0E0E0D]` near-black): ✅ inverts to near-white — legible
- Footer (`bg-[#0E0E0D]`): ✅ inverts to near-white — legible
- No `isolation: isolate` found anywhere — blend mode unblocked

---

## Acceptance Criteria Passed

**REQ-02 (Scroll-hide glitch-free):**
- [x] `gsap.matchMedia` gates scroll-hide to ≤1199px only
- [x] `lastDir` debounce prevents conflicting tweens
- [x] Cleanup `st.kill()` on matchMedia revert
- [x] `overwrite: 'auto'` prevents animation conflicts

**REQ-03 (Telemetry hidden):**
- [x] Bottom-left vertical text: `max-[1199px]:hidden` (display:none)
- [x] Coords block: `max-[1199px]:hidden` (display:none)
- [x] Cursor follower: `max-[1199px]:hidden` (display:none)
- [x] No inline style on cursor follower

**REQ-05 (blend legibility):**
- [x] `.hud-element` orphan CSS deleted
- [x] `mix-blend-difference` at HUD container level only
- [x] No `isolation` on ancestors
- [x] All section backgrounds verified safe

---

## Commit

`13c1299` — fix(hud): harden scroll-hide, remove baseVisibility conflict, purge orphaned CSS (Phase 1)
