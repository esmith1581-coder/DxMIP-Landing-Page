# Product
<!-- impeccable:product-schema 1 -->

## Platform
web

## Stack
Vite + React 19 + TypeScript, Tailwind CSS v4 (via `@tailwindcss/vite`), `lucide-react` for icons. Fonts self-hosted through Fontsource (`@fontsource-variable/archivo`, `@fontsource-variable/jetbrains-mono`).

## Product Definition (authoritative)
DxMIP is an **ERP-adjacent manufacturing capability augmentation platform**. It lets manufacturers extend the capabilities of their existing enterprise infrastructure without the significant cost, complexity and disruption of replacing or extensively customizing those systems. It is a flexible, cost-effective alternative for closing business capability gaps.

DxMIP is **not**: an ERP replacement, an industrial IoT infrastructure platform, a machine connectivity platform, or a manufacturing operating system.

## Core Value Proposition
- Extend existing enterprise capabilities.
- Preserve existing technology investments.
- Reduce dependency on cumbersome enterprise software customizations.
- Provide a lower-cost alternative to traditional enterprise software investments.
- Reduce reliance on spreadsheets, disconnected applications, manual workarounds, tribal knowledge and fragmented information.
- Let businesses apply their own business rules across multiple operational use cases.

## Brand Messaging
- **Extend. Don't Replace.**
- **More capability. Lower cost. Less disruption.**
- **Your business shouldn't be limited by your software.**

## Users
Manufacturing companies with capability gaps in their existing ERP and enterprise infrastructure. Decision-makers and stakeholders:

- CEOs, business owners and managing directors.
- COOs and manufacturing operations directors.
- Plant managers.
- Production and capacity planning managers.
- Commercial, sales and estimation directors.
- Quality management leaders.
- Supply chain leaders.
- CIOs, CTOs and digital transformation leaders.

The page appeals to business and technical decision-makers, but its primary narrative is driven by business challenges and commercial value. Controls engineers, PLC specialists and industrial automation engineers are **not** the primary audience.

## What DxMIP Does Today (source: DxMIP application repository)
The page describes only what the DxMIP repository implements. Evidence: `docs/ARCHITECTURE-EVIDENCE.md`.

- **Quote Engine / drawing to quote (M06)**: upload a customer PDF with quote context; an AI model reads it into a parts list using a versioned interpretation profile (cabinet drawings today), flagging conflicts, unstated specifications, customer questions and exclusions; an estimator reviews beside the PDF, corrects quantities and units, confirms catalogue matches, adds missing parts and attests completeness; quote revisions; approval with blockers and rationale; downloadable customer proposal (printable / save as PDF); manual-entry fallback.
- **Price Engine** (subsystem of the Quote Engine): versioned catalogue, rate tables and pricing sets (currency, margin policies, commission, category coefficients, rounding, minimum, VAT, discount, margin-floor warning); CSV price-list import with server-side validation and preview; saved revisions keep their pinned prices.
- **Rules Engine** (strategic differentiator): tenant rules drafted and tested in the browser, published by an approver as immutable versions, evaluated with recorded evidence. Applies today to quote discounts (market × customer segment), quality inspection criteria and decision steps in approval workflows.
- **Quality Inspection (M04)**: inspection photos, findings against versioned criteria and thresholds, GO / review / NO-GO recommendation, manager review and final disposition, inspection history.
- **Production Tracking (M02)**: production orders with sequential operations, printed QR labels, phone camera scanning, explicit start/complete confirmation, desktop status and timeline.
- **Platform controls**: single sign-on, server-checked roles and permissions, tenant isolation (database row-level security), per-tenant module entitlements, versioning, audit trail with correlation IDs.

Not built and not to be claimed: production planning, capacity planning, machine integration, supplier, financial or analytics modules, and working ERP connectors. Production and capacity planning were removed from the page for this reason; restore them only when the repository implements them.

## Commercial Narrative
Lead with business problems, not technical specifications. Prospects should recognize their own operational challenges and see that a more affordable, less disruptive alternative may exist. Engagement questions are conversation openers, not feature descriptions:

- **ERP limitations**: Do you need more from your existing ERP without the expense of replacing or extensively customizing it?
- **Quoting**: Is responding to quote requests a pain point for your business?
- **Pricing**: Are your pricing decisions dependent on complex spreadsheets, manual calculations and individual expertise?
- **Production tracking**: Can you see where each order is on the shop floor without walking out to check?
- **Quality management**: How easily can you identify recurring quality issues and consistently apply corrective actions?
- **Business rules**: Is critical business logic buried in spreadsheets, documentation or the heads of key employees?
- **Fragmented information**: How much time does your team spend gathering information from disconnected systems before making business decisions?
- **Other challenges**: What business processes are you managing outside your ERP because your existing systems cannot adequately support them?

## Calls to Action
- Primary CTA: **Let's Explore What's Possible**.
- Supporting copy: *A conversation about your business, your challenges and your options.*
- Contextual CTAs may appear throughout, but all support the same consultative engagement.
- Retired and not to be reused: `REQUEST_DEMO`, `Deploy Sandbox`, `Read API Specs`, `Validate with your data`. No pilot-recruitment or product-validation messaging.

## Architecture (verified, for the `// 01_ARCHITECTURE` graphic)
Evidence for every element is in [`docs/ARCHITECTURE-EVIDENCE.md`](docs/ARCHITECTURE-EVIDENCE.md). The graphic shows what comes in (drawings, price lists, QR scans and photos), capture and review where a person confirms, and the hub: EventBus with transactional outbox, Price Engine and Rules Engine working together to feed the Quote Engine deterministically (this is a headline differentiator and must stay visible), Quality and Production modules, and approvals with audit trail. It must not show ERP integration, machine connectivity, edge gateways, digital twins or ML models.

## Evidence on Hand
No customer names, logos, testimonials, case studies, performance metrics, uptime figures, certifications or prices. Do not fabricate any of them, and do not attach numbers to claims.

## Product Principles
1. Problems before features: open with the reader's operational challenge.
2. Extend, don't replace: every section reinforces that existing systems stay.
3. Show the real architecture, simply: draw only what the product verifiably does.
4. Invite a conversation, never a hard sell.

## Accessibility & Inclusion
WCAG 2.2 AA: text contrast ≥ 4.5:1, keyboard-operable tabs, visible focus, reduced motion respected for animated paths.
