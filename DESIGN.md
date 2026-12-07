---
name: DxMIP
description: "Extend. Don't Replace. ERP-adjacent manufacturing capability augmentation."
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

<!-- impeccable:design-map -->
Name: DxMIP
Colors: paper #F8FAFC, sheet #FFFFFF, hairline #CBD5E1, grid-minor #E2E8F0, ink #0F172A, ink-2 #334155, ink-3 #475569, blueprint #0284C7, blueprint-text #0369A1, blueprint-tint #E0F2FE, amber #F59E0B, amber-deep #B45309, footer-ink #0F172A
North Star: "The Issued Drawing"
Rules:
- The Signal Rule. Amber marks exactly one primary action per viewport plus the animated markers in the architecture drawing.
- The No-Grey-On-Colour Rule. On the dark footer, secondary text is tinted slate (#94A3B8), never a neutral grey.
- The Measurement Rule. Mono is reserved for things that are designated or typed: section numbers, IDs, component designations, control labels.
- The Flat Drawing Rule. A drawing has no shadows.
Don't:
- Don't use border radius, drop shadows, gradients or glass.
- Don't set prose in mono or use mono as decoration.
- Don't put amber text on paper.
- Don't invent customers, logos, testimonials, prices, metrics or certifications.
Do:
- Do lead with the reader's business question; keep specifications secondary.
- Do use shared-hairline grids so borders stay 1px.
- Do keep architecture content traceable to docs/ARCHITECTURE-EVIDENCE.md.
- Do theme selection (`::selection` Blueprint Tint), scrollbars and focus rings from the palette.
Full: .impeccable/design-full.md (read a section when you need its detail)
