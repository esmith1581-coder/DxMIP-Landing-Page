---
name: DxMIP
description: "Extend. Don't Replace. ERP-adjacent manufacturing capability augmentation."
colors:
  paper: "#F8FAFC"
  sheet: "#FFFFFF"
  hairline: "#CBD5E1"
  grid-minor: "#E5E7EB"
  ink: "#0F2D3D"        # Deep Navy (brand primary)
  ink-2: "#1F2937"      # Charcoal (body text)
  ink-3: "#29475A"      # Slate Navy (secondary)
  blueprint: "#12C6CB"  # Teal (paths, active states)
  blueprint-text: "#0B7377"
  blueprint-tint: "#E3F7F8"
  signal: "#12C6CB"     # Teal (primary action, path markers)
  slate-tint: "#A9BCC8"
  field-dark: "#64869A"
typography:
  display: "Inter Variable, wght 800, tracking -0.035em"
  body: "Inter Variable, wght 400"
  mono: "JetBrains Mono Variable"
---

# Design System: DxMIP

<!-- impeccable:design-map -->
Name: DxMIP
Brand guide: DxMIP brand identity (Devslate Manufacturing Intelligence Platform). Logo assets in public/brand/ (full colour and reversed); never redraw the logo.
Colors: Deep Navy #0F2D3D, Slate Navy #29475A, Teal #12C6CB, Charcoal #1F2937, Light Gray #E5E7EB; teal text uses #0B7377 for contrast.
Type: Inter (brand), JetBrains Mono for drawing annotations.
North Star: "The Issued Drawing"
Rules:
- The Signal Rule. Teal fill marks exactly one primary action per viewport plus the animated markers in the architecture drawing. Text on teal is Deep Navy.
- The No-Grey-On-Colour Rule. On Deep Navy, secondary text is #A9BCC8 and form-field borders #64869A (3:1), never a neutral grey.
- The Measurement Rule. Mono is reserved for things that are designated or typed: section numbers, IDs, component designations, control labels.
- The Flat Drawing Rule. A drawing has no shadows.
Don't:
- Don't use border radius, drop shadows, gradients or glass.
- Don't set prose in mono or use mono as decoration.
- Don't put bright teal (#12C6CB) text on paper (2.1:1); use #0B7377.
- Don't invent customers, logos, testimonials, prices, metrics or certifications.
Do:
- Do lead with the reader's business question; keep specifications secondary.
- Do use shared-hairline grids so borders stay 1px.
- Do keep architecture content traceable to docs/ARCHITECTURE-EVIDENCE.md.
- Do theme selection (`::selection` Blueprint Tint), scrollbars and focus rings from the palette.
Full: .impeccable/design-full.md (read a section when you need its detail)
