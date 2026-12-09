# Nerja STEM Workshop Announcement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish the confirmed December 19, 2026 STEM workshop details on the bilingual website without implying a recurring program is already open.

**Architecture:** Add one event feature on the Spanish/English homepages and full event details to the Spanish/English Youth pages. Adjust both Contact pages so they distinguish this confirmed event from the broader offer, which remains in preparation.

**Tech Stack:** Astro 7, static `.astro` pages, existing CSS.

**Spec:** `docs/superpowers/specs/2026-12-09-taller-stem-nerja-design.md`

## Global Constraints

- Event date: Saturday, December 19, 2026; time: 10:00–13:00.
- Venue: Academia Aprende Inglés Jugando, Nerja.
- Audience: ages 8–12; price: €30 per participant, materials included.
- Registration contact: +34 614 24 27 16 and existing WhatsApp link.
- Do not claim remaining places, invent booking URLs, or imply a regular schedule is confirmed.
- Keep Spanish and English pages aligned in meaning.

## Review Focus

- The date is not mistaken for another year; assert `19 de diciembre de 2026` / `December 19, 2026` in generated pages.
- Contact wording no longer says there are no dates/prices; assert the confirmed event info is present in both languages.
- Mobile event details remain readable; inspect styles and generated structure at narrow widths.
- Telephone and WhatsApp links remain functional; assert their `tel:` and `wa.me` destinations.
- No unsupported availability claim is added; inspect both language event calls to action.

---

### Task 1: Publish event details in the home and Youth pages

**Files:**
- Modify: `src/pages/index.astro`
- Modify: `src/pages/en/index.astro`
- Modify: `src/pages/jovenes.astro`
- Modify: `src/pages/en/jovenes.astro`
- Modify: `src/styles/global.css` (only if existing styles cannot present details responsively)

**Interfaces:**
- Home teaser links to the detailed event section on the matching Youth page (`/jovenes/#taller-stem-nerja` and `/en/jovenes/#taller-stem-nerja`).

- [x] Add bilingual homepage feature with date, location, ages, price, materials-included note, and link to details.
- [x] Add detailed, scannable event section with date/time, venue, audience, price, principal LDR Christmas-light project, additional topics, instructor, and telephone/WhatsApp contact.
- [x] Run `npm run check` and `npm run build`; expected: zero diagnostics and successful static generation.
- [x] Inspect generated homepage and Youth HTML to assert the exact dates, prices, anchor links, and contact destinations.

### Task 2: Correct Contact-page availability copy

**Files:**
- Modify: `src/pages/contacto.astro`
- Modify: `src/pages/en/contacto.astro`

**Interfaces:**
- Consumes the same confirmed event facts in the spec; no new shared data module is introduced.

- [x] Replace the blanket “no dates/prices” statement with wording that identifies this confirmed workshop and clarifies that the wider program remains in preparation.
- [x] Run `npm run check` and `npm run build`; expected: zero diagnostics and successful static generation.
- [x] Inspect both generated Contact pages and assert that neither contains the outdated no-dates/no-prices claim.
