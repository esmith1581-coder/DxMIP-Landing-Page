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

<!-- impeccable:design-map -->
Name: DxMIP
Colors: paper #F8FAFC, sheet #FFFFFF, hairline #CBD5E1, grid-minor #E2E8F0, ink #0F172A, ink-2 #334155, ink-3 #475569, blueprint #0284C7, blueprint-text #0369A1, blueprint-tint #E0F2FE, amber #F59E0B, amber-deep #B45309, footer-ink #0F172A
North Star: "The Issued Drawing"
Rules:
- The Signal Rule. Amber marks exactly one primary action per viewport plus live telemetry.
- The No-Grey-On-Colour Rule. On the dark footer, secondary text is tinted slate (#94A3B8), never a neutral grey.
- The Measurement Rule. Mono is reserved for things that are measured, designated or typed: figures, units, IDs, status codes, protocol names, control labels.
- The Flat Drawing Rule. A drawing has no shadows.
Don't:
- Don't use border radius, drop shadows, gradients or glass.
- Don't set prose in mono or use mono as decoration.
- Don't put amber text on paper.
- Don't invent customers, logos, testimonials or prices.
Do:
- Do put a unit or standard on every number (`ms`, `h/mo`, `%`, `ISO 27001`).
- Do use shared-hairline grids so borders stay 1px.
- Do label the ROI model's assumptions next to its output.
- Do theme selection (`::selection` Blueprint Tint), scrollbars and focus rings from the palette.
Full: .impeccable/design-full.md (read a section when you need its detail)
