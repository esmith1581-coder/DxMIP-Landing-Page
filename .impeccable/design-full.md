> **Superseded palette and type:** the DxMIP brand guide now applies (see DESIGN.md): Deep Navy, Slate Navy, Teal, Charcoal, Light Gray, Inter. References below to Archivo, amber or the old slate/sky colours are historical.

---
name: DxMIP
description: The Operating System for Connected Manufacturing. Enterprise Manufacturing PaaS.
colors:
  paper: "#F8FAFC"
  sheet: "#FFFFFF"
  hairline: "#CBD5E1"
  grid-minor: "#E2E8F0"
  ink: "#0F172A"
  ink-2: "#334155"
  ink-3: "#475569"
  blueprint: "#0284C7"
  blueprint-text: "#0369A1"
  blueprint-tint: "#E0F2FE"
  amber: "#F59E0B"
  amber-deep: "#B45309"
  footer-ink: "#0F172A"
typography:
  display: "Archivo Variable, wdth 112, wght 800"
  body: "Archivo Variable, wdth 100, wght 400"
  mono: "JetBrains Mono Variable"
---

# Design System: DxMIP

## Overview

**Creative North Star: "The Issued Drawing"**

The page is an engineering drawing set issued for construction. Every surface is drafting paper on a measured grid; every container is a framed view with registration crosshairs at its corners; every number is a dimension with a unit. The visitor should feel they are reading a controlled document produced by people who build plants, not a marketing page about them.

Density is high but ordered. Content sits in ruled cells separated by 1px hairlines, never in floating cards with shadows. Colour is functional and scarce: blueprint blue marks data paths, links and active states; safety amber marks the one thing to do next and the animated markers in the architecture drawing. Everything else is ink on paper.

**Key Characteristics:**
- Architectural grid background (8px minor / 64px major) on `#F8FAFC` paper.
- 1px `#CBD5E1` hairline structure; zero border radius; zero drop shadows.
- `+` registration crosshairs on the corners of major frames.
- Monospace for measurements, status, module and section designations, and controls only.
- Wide, heavy geometric sans display headings.

## Colors

Ink on drafting paper with two functional signal colours.

### Primary
- **Blueprint Blue** (#0284C7): schematic strokes, active data paths, focus rings, slider tracks, links at large size. For small text on paper use **Blueprint Text** (#0369A1), which clears 4.5:1.
- **Blueprint Tint** (#E0F2FE): selected tab and active-cell fills.

### Secondary
- **Safety Amber** (#F59E0B): primary CTA fills and architecture-path markers only. Never used as text on paper (fails contrast). Text on amber is Ink.
- **Amber Deep** (#B45309): amber hover state and amber-family small text where needed.

### Neutral
- **Paper** (#F8FAFC): page ground.
- **Sheet** (#FFFFFF): framed views that need to lift off the grid.
- **Hairline** (#CBD5E1): every structural border and rule.
- **Grid Minor** (#E2E8F0): background grid lines.
- **Ink** (#0F172A): headings, body, the footer ground.
- **Ink 2 / Ink 3** (#334155 / #475569): secondary copy and captions.

### Named Rules
**The Signal Rule.** Amber marks exactly one primary action per viewport plus the architecture-path markers. If two amber buttons compete, one becomes an outline.

**The No-Grey-On-Colour Rule.** On the dark footer, secondary text is tinted slate (#94A3B8), never a neutral grey.

## Typography

**Display Font:** Archivo Variable at expanded width (wdth 112–118), weight 800
**Body Font:** Archivo Variable, normal width
**Label/Mono Font:** JetBrains Mono Variable

**Character:** An industrial grotesque stretched wide reads like lettering on a title block; JetBrains Mono carries the numbers and designations the way a CAD annotation layer would.

### Hierarchy
- **Display** (800, clamp(2.5rem, 5.2vw, 4.5rem), 0.98): hero headline only. Tracking -0.03em.
- **Headline** (800, clamp(1.75rem, 3vw, 2.5rem), 1.05): section headings.
- **Title** (700, 1.125rem, 1.25): module and tier names.
- **Body** (400, 1rem / 1.0625rem, 1.6): max 62ch.
- **Mono Label** (500, 0.6875–0.75rem, 0.08em tracking, uppercase): section designations, module IDs, status, units.
- **Mono Figure** (600, tabular-nums): every metric and calculator output.

### Named Rules
**The Measurement Rule.** Mono is reserved for things that are measured, designated or typed: figures, units, IDs, status codes, protocol names, control labels. Prose is never set in mono.

## Layout

12-column content frame, max width 1280px, 24px gutters (16px mobile). Vertical rhythm on an 8px base: section padding 96px desktop / 64px mobile; heading-to-body 16px; groups separated by 32–48px. Sections are full-width bands divided by a single hairline. Each section heading row is a title block: the mono section designation (`// 01_ARCHITECTURE`) sits in a left gutter cell, the headline in the main cell.

Grids are built with shared hairlines (cells on a 1px-gap grid over a hairline-coloured ground), so borders never double.

## Elevation & Depth

None. Depth is conveyed by framing (hairline rectangles with corner crosshairs), by Sheet white against Paper, and by the dark footer band. No box-shadows anywhere.

### Named Rules
**The Flat Drawing Rule.** A drawing has no shadows. If a surface needs emphasis, frame it, tint it blueprint, or ink it.

## Shapes

Square corners everywhere (radius 0). Recurring geometry: the `+` crosshair (11px, 1px stroke) at frame corners; dimension lines with tick ends; dashed leader lines in the schematic; the logo mark is a square frame with an offset inner square and a node.

## Components

### Buttons
- **Shape:** square (0), 44px min height, mono uppercase label 13px, 0.06em tracking.
- **Primary:** Safety Amber fill, Ink text, 1px Ink border. Arrow suffix `->` drawn as a Lucide icon.
- **Hover / Focus:** fill shifts to #FBBF24 / outline 2px Blueprint offset 2px. Press translates 1px.
- **Secondary:** Sheet fill, Ink text, 1px Ink border; hover fills Blueprint Tint.

### Chips (status pill)
- Mono 11px, bracketed text `[SYS_STATUS: ...]`, 1px hairline border, live amber dot with a slow pulse (disabled under reduced motion).

### Frames (containers)
- Radius 0, Sheet or Paper fill, 1px Hairline border, crosshairs on four corners, optional mono designation in the top-left corner cell.

### Inputs (sliders)
- Native range input, 2px Ink track, Blueprint filled portion, 16px square thumb in Sheet with Ink border; focus ring Blueprint. Value readout in mono figures with unit.

### Navigation
- Top specification bar: hairline-bottom band on Paper, logo mark + wordmark, positioning pill, mono nav links with Blueprint underline on hover, amber `Let's Explore` CTA. On mobile the links collapse into a toggled sheet.

### Interactive CAD Schematic (signature)
- Inline SVG on its own grid. Three frames (Your Existing Enterprise, Connector & Adaptation, DxMIP Hub & Domain Spokes) with component boxes, connected by paths. Tabs (`Extend Your ERP`, `Quote · Price · Rules`, `Shared Rules`) select which paths are active: active paths draw in Blueprint with animated dash flow and amber markers; inactive paths fall back to hairline dashes. Content must trace to docs/ARCHITECTURE-EVIDENCE.md.

## Do's and Don'ts

### Do:
- **Do** lead with the reader's business question; keep specifications secondary.
- **Do** use shared-hairline grids so borders stay 1px.
- **Do** keep architecture content traceable to docs/ARCHITECTURE-EVIDENCE.md.
- **Do** theme selection (`::selection` Blueprint Tint), scrollbars and focus rings from the palette.

### Don't:
- **Don't** use border radius, drop shadows, gradients or glass.
- **Don't** set prose in mono or use mono as decoration.
- **Don't** put amber text on paper.
- **Don't** invent customers, logos, testimonials or prices.
