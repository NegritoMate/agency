# Roadmap — Agency Brutalist Portfolio

**Milestone:** v1.0 — Technical Excellence & Responsive Polish
**Mode:** YOLO | Parallel execution | Plan-check + Verifier enabled

---

## Phase Overview

| Phase | Name | Status | Requirements |
|-------|------|--------|--------------|
| 1 | HUD System Hardening | ⬜ Pending | REQ-02, REQ-03, REQ-05 |
| 2 | Responsive Layout Unification | ⬜ Pending | REQ-01, REQ-06 |
| 3 | GSAP Performance Pass | ✅ Complete | REQ-04 |
| 4 | Mobile Interaction Polish | ⬜ Pending | REQ-07 |
| 5 | QA & Cross-Section Audit | ⬜ Pending | All REQs |

---

## Phase 1 · HUD System Hardening

**Goal:** The HUD is the most complex fixed overlay in the codebase. Fix all glitch vectors — scroll-hide conflicts, telemetry visibility leaks, and blend-mode legibility gaps — before touching layout.

**Requirements:** REQ-02 (scroll-hide), REQ-03 (telemetry hidden), REQ-05 (blend legibility)

**Scope:**
- Audit and harden `gsap.matchMedia` scroll-hide logic in `HUD.jsx`
- Ensure telemetry elements use `hidden` (display:none) not just opacity
- Verify `overwrite: true` on all competing HUD tweens
- Audit all section backgrounds for blend-mode legibility failure cases
- Confirm `IntersectionObserver` + GSAP opacity don't conflict at footer

**Success Measures:**
- [ ] HUD hides/shows cleanly on 390px scroll with zero flicker
- [ ] No telemetry elements visible on mobile
- [ ] HUD text is legible on every section background

---

## Phase 2 · Responsive Layout Unification

**Goal:** Unify horizontal margins and alignment across all 5 sections at every breakpoint below 1200px.

**Requirements:** REQ-01 (centered layout), REQ-06 (footer mobile)

**Scope:**
- Audit `px-*` and `items-*` classes in Hero, Manifesto, Works, Capabilities, Footer
- Standardize to `px-12` (mobile) / `px-32` (tablet) across all sections
- Fix any remaining left-alignment artifacts
- Fix footer bottom-bar column stack on mobile
- Ensure `HireButton` is centered on mobile

**Success Measures:**
- [ ] No section shows asymmetric margins on a 390px screen
- [ ] Footer bottom bar has no overflow or misalignment at 390px
- [ ] All section headings are `text-center` on mobile

---

## Phase 3 · GSAP Performance Pass

**Goal:** Make scrub animations objectively smooth on 390px devices by removing expensive CSS properties from the scroll animation path.

**Requirements:** REQ-04 (scrub performance)

**Scope:**
- Manifesto: confirm mobile branch uses `opacity` only (no `y` scrub)
- Footer: evaluate whether `rotate` should be removed from mobile scrub
- Add `will-change` hints to scrolled elements
- Audit `scrub` values — cap at 0.5 on mobile branches
- Ensure no nested `requestAnimationFrame` + ScrollTrigger double-pump

**Success Measures:**
- [ ] Manifesto reveal on 390px is opacity-only (no transform jank)
- [ ] Footer title scrub has no visible stutter at 390px
- [ ] `will-change` applied pre-init on animated targets

---

## Phase 4 · Mobile Interaction Polish

**Goal:** Ensure that desktop-only hover interactions don't bleed into touch experience.

**Requirements:** REQ-07 (capabilities hover states)

**Scope:**
- Audit CapabilitiesSection for hover-triggered effects
- Gate all hover expansions behind `@media (hover: hover)` or JS pointer checks
- Ensure capability rows are tap-safe and readable on 390px
- Test for sticky/persisted hover state after tap on iOS

**Success Measures:**
- [ ] No hover state persists after tap on iPhone 14 Safari
- [ ] Capability rows are legible at 390px

---

## Phase 5 · QA & Cross-Section Audit

**Goal:** Full-pass audit of all requirements. Verify every REQ acceptance criterion is met. Produce a verification report.

**Requirements:** All (REQ-01 through REQ-07)

**Scope:**
- Visual audit at 390px, 810px, and 1440px
- Check all HUD states (scroll up/down, at footer, idle)
- Confirm `mix-blend-difference` legibility across all section backgrounds
- Run ESLint and check for console errors
- Write VERIFICATION.md with per-REQ pass/fail status

**Success Measures:**
- [ ] All 7 requirements marked ✓ in REQUIREMENTS.md
- [ ] No ESLint errors
- [ ] VERIFICATION.md exists with per-REQ audit

---

## Milestone Goal

When Phase 5 is complete, the Agency site is production-ready for its current feature set — mobile-polished, animation-smooth, and HUD-hardened. The codebase is clean and ready for Milestone 2 (new features).

---

*Generated: 2026-04-08 | Ready for /gsd-plan-phase 1*
