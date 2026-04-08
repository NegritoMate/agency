# Phase 2 Summary — Responsive Layout Unification

**Completed:** 2026-04-08
**Status:** ✅ Done

---

## What Was Fixed

### Plan 02-01 — Hero & Works Margin Unification

**Problem solved:** `HeroSection` and `WorksSection` used `px-5` (20px) on mobile and `px-8` (32px) on tablet — significantly narrower than the `px-12`/`px-32` convention used by Manifesto, Capabilities, and Footer.

| File | Token | Before | After |
|------|-------|--------|-------|
| `HeroSection.jsx` | Mobile margin | `max-[809px]:px-5` (20px) | `max-[809px]:px-12` (48px) |
| `HeroSection.jsx` | Tablet margin | `max-[1199px]:px-8` (32px) | `max-[1199px]:px-32` (128px) |
| `WorksSection.jsx` | Mobile margin | `max-[809px]:px-5` (20px) | `max-[809px]:px-12` (48px) |
| `WorksSection.jsx` | Tablet margin | `max-[1199px]:px-8` (32px) | `max-[1199px]:px-32` (128px) |

Desktop layout untouched (`lg:px-0` on Hero, `lg:px-[12vw]` on Works).  
Hero subtext `max-[1199px]:mx-auto` was already present — verified ✅.

### Plan 02-02 — Footer Mobile Layout Fix

**Problem 1 — Inline paddingLeft override:** `FooterSection.jsx` had `style={{ paddingLeft: 'max(1.25rem, calc(50vw - 600px + 2vw))' }}` as an inline style. Inline styles override Tailwind's `!` prefix utilities, making `!px-32`/`!px-12` ineffective on certain browsers. Fixed by:
- Extracting to `.footer-content-pad` CSS class in `index.css`
- Scoping it inside `@media (min-width: 1200px)` — zero effect on mobile/tablet
- Removing the `style` prop from JSX entirely

**Problem 2 — HireButton overflow:** `max-w-[90vw]` (351px on 390px screen) was wider than the padded container (390 - 96 = 294px), causing text to compress. Fixed with `max-w-full` — the button now fills its container width exactly.

**Problem 3 — Footer bottom bar overflow risk:** Added `overflow-hidden` to the footer bottom bar as a safety net against any edge-case content overflow at narrow widths.

---

## Acceptance Criteria Passed

**REQ-01 (Centered layout):**
- [x] Hero: `max-[809px]:px-12` / `max-[1199px]:px-32`
- [x] Works: `max-[809px]:px-12` / `max-[1199px]:px-32`
- [x] Manifesto: already correct (untouched)
- [x] Capabilities: already correct (untouched)
- [x] All 5 sections now use identical margin convention on mobile/tablet

**REQ-06 (Footer mobile layout):**
- [x] `footer-content-pad` class scopes asymmetric padding to desktop only
- [x] No inline `paddingLeft` in FooterSection.jsx
- [x] Footer bottom bar has `overflow-hidden`
- [x] HireButton uses `max-w-full` (respects container padding)

---

## Commit

`ce1e5d9` — fix(responsive): unify px-12/px-32 margins across Hero & Works, fix footer mobile layout (Phase 2)
