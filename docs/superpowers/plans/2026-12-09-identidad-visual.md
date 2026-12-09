# Brand Identity Integration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Integrate the official Inventa y Conecta logos, typography rules, and brand palette into the Astro website.

**Architecture:** Copy the official SVG assets into `public/identidad/`, then reference them from the shared header and the two relevant page heroes. Keep the existing global CSS tokens and font loading, aligning component colors and responsive sizing with the brand kit.

**Tech Stack:** Astro 7, TypeScript, CSS, SVG.

**Spec:** `docs/superpowers/specs/2026-12-09-identidad-visual-design.md`

## Global Constraints

- Use the exact official colors: `#123B46`, `#19A7A1`, `#F2A541`, `#F7F5EF`, `#30383B`.
- Use Sora for the brand/headings and Source Sans 3 for body and line names.
- Prefer official kit assets over hand-drawn logo approximations.
- Do not add dependencies or change page content/functionality.
- Preserve accessible names, keyboard focus visibility, sufficient contrast, and mobile layout.

## Review Focus

- Horizontal logo remains legible without overflowing at narrow widths; verify mobile CSS/build output.
- Youth and Technology line marks do not duplicate or obscure page headings; inspect both rendered page outputs.
- Official turquoise remains readable on light and dark surfaces; inspect link and button color combinations.
- SVG assets load from the expected public paths; verify generated HTML and successful build.
- Favicon remains valid after replacement; verify the built asset exists and is served as a static public file.

---

### Task 1: Copy official identity assets

**Files:**
- Create: `public/identidad/logo-horizontal.svg`
- Create: `public/identidad/linea-jovenes.svg`
- Create: `public/identidad/linea-tecnologia.svg`
- Create: `public/identidad/icono.svg`
- Create: `public/identidad/favicon.svg`

**Interfaces:**
- Produces static asset URLs `/identidad/logo-horizontal.svg`, `/identidad/linea-jovenes.svg`, `/identidad/linea-tecnologia.svg`, `/identidad/icono.svg`, and `/identidad/favicon.svg`.

- [x] Copy the five named SVG assets byte-for-byte from `Kit_Inventa_y_Conecta_v2`.
- [x] Verify each copied file exists and has the same SVG content as its source.

### Task 2: Apply identity to shared layout and page heroes

**Files:**
- Modify: `src/components/Header.astro`
- Modify: `src/layouts/Base.astro`
- Modify: `src/pages/jovenes.astro`
- Modify: `src/pages/tecnologia.astro`
- Modify: `src/styles/global.css`

**Interfaces:**
- Consumes the public asset URLs produced by Task 1.

- [x] Update header markup to use the horizontal official logo with meaningful alt text and responsive sizing.
- [x] Point the site icon link in `Base.astro` to `/identidad/favicon.svg`.
- [x] Add the corresponding line logo to each relevant page hero with an accessible text alternative.
- [x] Keep existing font imports and CSS custom properties; align typography assignments and theme colors with the brand specification while preserving contrast and focus styles.
- [x] Run `npm run check` and `npm run build`; expected: zero diagnostics and successful static generation.
- [x] Inspect generated HTML for the logo, favicon, and line-logo paths; verify no broken public-asset paths.
