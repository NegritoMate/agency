# Requirements — Agency Brutalist Portfolio

**Milestone:** v1.0 — Technical Excellence & Responsive Polish
**Status:** Active

---

## REQ-01 · Mobile/Tablet Centered Layout (All Sections)

**Priority:** Must
**Area:** Responsive / Layout

All sections (Hero, Manifesto, Works, Capabilities, Footer) must produce a unified, centered column layout below 1200px with consistent horizontal margins (`px-12` on mobile ≤809px, `px-32` on tablet 810–1199px).

**Acceptance Criteria:**
- [ ] No section has asymmetric left-alignment on mobile/tablet
- [ ] Margin is consistent across all 5 sections (same `px` values)
- [ ] Text alignment is `center` on mobile/tablet for all headings
- [ ] No overflow-x or horizontal scrollbar on any breakpoint

---

## REQ-02 · HUD Scroll-Hide (Glitch-Free)

**Priority:** Must
**Area:** HUD / Animation

The HUD top elements (`.hud-top-element`) must smoothly hide on scroll-down and reveal on scroll-up on mobile/tablet (≤1199px), using a single, non-conflicting GSAP ScrollTrigger instance.

**Acceptance Criteria:**
- [ ] `gsap.matchMedia` cleanly gates the scroll-hide logic to ≤1199px only
- [ ] No conflict between the HUD scroll-hide trigger and footer IntersectionObserver opacity
- [ ] HUD elements snap back smoothly on scroll-up (no stutter)
- [ ] No residual `opacity: 0` state after returning to top of page
- [ ] `overwrite: true` prevents animation conflicts on rapid scroll direction changes

---

## REQ-03 · HUD Telemetry Hidden on Mobile/Tablet

**Priority:** Must
**Area:** HUD / Layout

The HUD decorative data elements (coordinates, vertical text) must be fully hidden on mobile/tablet — no partial rendering, layout shift, or `visibility: hidden` gaps.

**Acceptance Criteria:**
- [ ] Bottom-left vertical text is hidden at ≤1199px with `hidden` or `display:none` (not just `opacity:0`)
- [ ] Coordinate block (LAT/LON) is hidden at ≤1199px
- [ ] Cursor follower element is hidden on touch devices (≤1199px)
- [ ] No phantom space from hidden elements on mobile layout

---

## REQ-04 · GSAP Scrub Performance at 390px

**Priority:** Must
**Area:** Performance / Animation

The Manifesto word-reveal and Footer title scrub animations must run at ≥55fps on a 390px-wide device (iPhone 14 baseline). No dropped frames, jank, or layout-recalculating CSS properties animated.

**Acceptance Criteria:**
- [ ] Manifesto mobile path uses `opacity` only (no `y` transform scrub on mobile)
- [ ] Footer `footer-title-line` scrub does not animate `opacity` and `rotate` simultaneously on mobile
- [ ] `will-change: transform, opacity` applied to animated elements before ScrollTrigger init
- [ ] No `requestAnimationFrame` + ScrollTrigger double-loop on the same element
- [ ] `scrub` value on mobile is ≤ 0.5 (prevents over-computation)

---

## REQ-05 · mix-blend-difference Legibility

**Priority:** Must
**Area:** Visual / HUD

HUD text using `mix-blend-difference` + `color: white` must be legible (sufficient contrast) against all section backgrounds in the page stack.

**Acceptance Criteria:**
- [ ] HUD text is visible on white Hero background (inverts to black)
- [ ] HUD text is visible on dark Footer background (inverts to white)
- [ ] HUD text is visible on mid-grey or semi-transparent Capabilities background
- [ ] No section background uses a color that makes inverted white invisible (e.g. no pure `#808080`)
- [ ] `mix-blend-mode: difference` is consistently applied on the HUD container (not mixed with `multiply` children)

---

## REQ-06 · Footer Mobile Layout

**Priority:** Should
**Area:** Responsive / Layout

The footer bottom bar must collapse to a clean vertical stack on mobile/tablet without overflow, misalignment, or clipping.

**Acceptance Criteria:**
- [ ] Social links collapse to centered column on ≤1199px
- [ ] UTC clock is centered below social links on mobile
- [ ] No horizontal overflow in footer bottom bar at 390px
- [ ] `HireButton` is centered on mobile

---

## REQ-07 · Capabilities Hover States Mobile

**Priority:** Should
**Area:** Mobile / Interaction

CapabilitiesSection hover-triggered layout expansions (images, panels) must not activate on touch/mobile — they should only trigger on pointer hover (desktop pointer).

**Acceptance Criteria:**
- [ ] `@media (hover: hover)` or JS pointer check gates all hover-expansion effects
- [ ] No accidental hover state persists after a tap on mobile
- [ ] Capabilities list rows are readable and tap-safe on 390px width

---

## Out of Scope

- New sections/features (blog, contact form, case studies) — milestone 2
- Performance Lighthouse scoring beyond animation smoothness — separate audit
- SEO meta optimization — separate phase
- Backend or CMS integration — not planned for v1
- i18n / multilingual — not needed

---

*Generated: 2026-04-08 | Milestone: v1.0*
