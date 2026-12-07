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

## Established Capabilities
- **Quote Engine**: streamlines complex quoting and estimation and reduces the effort of responding to quote requests. Its associated subsystems include the Price Engine and the Rules Engine.
- **Price Engine**: structured pricing logic that reduces reliance on manual calculations and complex spreadsheets. A subsystem of the Quote Engine.
- **Rules Engine** (strategic differentiator): tenants define and apply business rules reflecting their own requirements. It is associated with the Quote Engine, but applies across multiple business use cases, not only quoting and pricing.
- **ERP-adjacent capability augmentation**: complements existing enterprise infrastructure rather than replacing it.
- **Configurability**: addresses each business's specific operational requirements rather than forcing it to adapt to the limits of existing software.

Do not redefine these relationships, and do not invent separately named engines or modules for the use cases below.

## Business Use Cases (existing, comparable visibility)
- Quoting and estimation.
- Pricing and commercial decision-making.
- Quality management.
- Production planning.
- Capacity planning.
- Tenant-defined business rules and decision-making.

Never describe any of these as emerging, experimental, under development, planned, future or awaiting validation. Never imply customers are being recruited to validate the product. DxMIP is not primarily a quoting application. Other business challenges can be explored in conversation; the page must not artificially limit DxMIP to this list.

## Commercial Narrative
Lead with business problems, not technical specifications. Prospects should recognize their own operational challenges and see that a more affordable, less disruptive alternative may exist. Engagement questions are conversation openers, not feature descriptions:

- **ERP limitations**: Do you need more from your existing ERP without the expense of replacing or extensively customizing it?
- **Quoting**: Is responding to quote requests a pain point for your business?
- **Pricing**: Are your pricing decisions dependent on complex spreadsheets, manual calculations and individual expertise?
- **Production planning**: How easily can you gain visibility into your production plans, make changes and understand their impact? How many spreadsheets, applications and conversations does it take to make a single production planning decision?
- **Capacity planning**: Can you quickly identify available production capacity, resource constraints and potential bottlenecks?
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
Technical assertions must trace to the DxMIP application repository (`esmith1581-coder/DxMIP`), not to this page or earlier versions of this file. Evidence for every assertion the graphic makes is in [`docs/ARCHITECTURE-EVIDENCE.md`](docs/ARCHITECTURE-EVIDENCE.md). In summary, the graphic may show:

- Hub-and-spoke: shared Hub services (Decision & Rules, Workflow and approvals, Integration, Audit, Events) with domain Spokes that own business meaning.
- Connector and Adaptation Layer: replaceable adapters that sit between customer systems and DxMIP and map source data into canonical facts.
- Rules Engine: tenant-scoped, versioned rules, published with approval, evaluated with recorded evidence; used by quoting, quality and workflow approvals.
- Quote Engine with its Price Engine: versioned price lists, rate tables and pricing sets; opt-in published rules; approval of each calculated revision.
- Internal EventBus with a transactional (database) outbox.

The graphic must not show machine connectivity, PLC/CNC/sensor sources, edge gateways, digital twins, ML models or named third-party ERP connectors. Do not claim technology or hardware independence beyond "replaceable adapters", and do not call events "canonical manufacturing events".

## Evidence on Hand
No customer names, logos, testimonials, case studies, performance metrics, uptime figures, certifications or prices. Do not fabricate any of them, and do not attach numbers to claims.

## Product Principles
1. Problems before features: open with the reader's operational challenge.
2. Extend, don't replace: every section reinforces that existing systems stay.
3. Show the real architecture, simply: draw only what the product verifiably does.
4. Invite a conversation, never a hard sell.

## Accessibility & Inclusion
WCAG 2.2 AA: text contrast ≥ 4.5:1, keyboard-operable tabs, visible focus, reduced motion respected for animated paths.
