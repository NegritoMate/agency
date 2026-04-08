# Agency — Brutalist Portfolio

## What This Is

A single-page, client-side React portfolio/agency site built with Vite. The aesthetic is brutalist — raw, asymmetric, high-contrast — powered by GSAP ScrollTrigger animations and Framer Motion interactions. The site targets creative agencies and freelancers who want to make a disruptive first impression.

The design philosophy: **motion is narrative**, every scroll triggers a deliberate typographic or spatial event.

## Core Value

Deliver a pixel-perfect, butter-smooth brutalist experience that feels premium on every device, from 390px mobile to 4K desktop — with zero jank on scroll animations.

## Context

- **Stack**: React 19 + Vite 8 + Tailwind CSS 4 + GSAP 3 + Framer Motion 12
- **Breakpoints**: Mobile ≤809px / Tablet 810–1199px / Desktop ≥1200px
- **Current milestone**: Phase 1 — Technical Polish & Responsive Unification

## Requirements

### Validated

- ✓ React SPA with Vite build pipeline — existing
- ✓ Section-based layout: Hero, Manifesto, Works, Capabilities, Footer — existing
- ✓ GSAP ScrollTrigger word-reveal animations (Manifesto, Hero) — existing
- ✓ Custom crosshair cursor (desktop only, hidden on mobile) — existing
- ✓ HUD overlay with status, menu, coordinates (desktop), scroll invite — existing
- ✓ `mix-blend-difference` contrast technique on HUD elements — existing
- ✓ Brutalist asymmetric desktop layout with centered mobile column — existing

### Active

- [ ] **REQ-01**: Mobile/tablet centered layout is 100% consistent across ALL sections (Hero, Manifesto, Works, Capabilities, Footer)
- [ ] **REQ-02**: HUD scroll-hide animation on mobile/tablet (≤1199px) is glitch-free and uses a single, non-conflicting GSAP ScrollTrigger instance
- [ ] **REQ-03**: HUD telemetry elements (coordinates, vertical text) are completely hidden on mobile/tablet — no partial visibility or layout shift
- [ ] **REQ-04**: GSAP scrub animations in Footer and Manifesto are butter-smooth at 390px — no jank, stutter, or over-computation
- [ ] **REQ-05**: `mix-blend-difference` HUD text is legible on all section backgrounds (white hero, dark footer, mid-grey capabilities)
- [ ] **REQ-06**: Footer bottom-bar layout collapses cleanly on mobile without overflow or misalignment
- [ ] **REQ-07**: CapabilitiesSection hover states on mobile do not trigger unintended layout shifts

### Out of Scope

- New sections or content (contact form, blog, case studies) — deferred to milestone 2
- Backend/CMS integration — not planned for v1
- i18n / multilingual support — not needed
- Lighthouse performance optimization beyond 390px GSAP scrub — out of scope for now

## Key Decisions

| Decision | Rationale | Outcome |
|---|---|---|
| `mix-blend-difference` on HUD text | Ensures legibility against any background color without needing JS color-switching | — Active |
| GSAP `gsap.matchMedia()` for responsive logic | Keeps responsive GSAP code encapsulated and avoids stale instances on resize | — Active |
| No route-based nav, single scroll page | Portfolio is one long narrative — no need for multi-page routing | — Decided |
| `scrub: 0.8` on Manifesto mobile | Lightweight scrub value for 390px — balances smoothness vs responsiveness | — Active, under review |
| HUD hides at footer via `IntersectionObserver` | Simpler and more performant than a scroll-position check | — Active |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-04-08 after initialization*
