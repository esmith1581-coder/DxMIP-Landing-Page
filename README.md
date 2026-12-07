# DxMIP Landing Page

Marketing site for **DxMIP**, an ERP-adjacent manufacturing capability augmentation platform. Built with Vite, React, TypeScript, Tailwind CSS v4 and `lucide-react`.

## Run

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

## Deploy

Pushes to `main` build the site and publish `dist/` to GitHub Pages via `.github/workflows/deploy-pages.yml`. One-time setup: **Settings → Pages → Source: GitHub Actions**. The Vite `base` is `/DxMIP-Landing-Page/`; change it in `vite.config.ts` if the repo is renamed or a custom domain is used (set it to `/`).

## Design context

- `PRODUCT.md`: authoritative product definition, positioning, audience and claims the page may make.
- `docs/ARCHITECTURE-EVIDENCE.md`: repository evidence behind every element of the `// 01_ARCHITECTURE` graphic.
- `DESIGN.md`: the "Issued Drawing" visual system (tokens, type, components, rules).
- `.claude/skills/impeccable/`: the Impeccable design skill used to build and review the UI.
