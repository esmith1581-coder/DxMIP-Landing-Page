# Product
<!-- impeccable:product-schema 1 -->

## Platform
web

## Stack
Vite + React 19 + TypeScript, Tailwind CSS v4 (via `@tailwindcss/vite`), `lucide-react` for icons. Fonts self-hosted through Fontsource (`@fontsource-variable/archivo`, `@fontsource-variable/jetbrains-mono`). Chosen by the user in the original brief.

## Users
Two audiences, weighted equally (confirmed):

- **Plant / OT engineering leads**: controls and automation engineers, plant IT/OT architects. They evaluate integration depth: which PLC drivers and protocols are native, edge latency, how data is modelled (Unified Namespace), and how OT networks are protected. They distrust marketing copy and read specs.
- **Operations executives (VP Ops, COO, plant managers)**: evaluate OEE improvement, cost of unplanned downtime, and how the platform scales from one line to a multi-plant estate.

The page serves the engineer with technical proof first, then gives the executive an ROI argument they can test with their own numbers.

## Product Purpose
DxMIP is an enterprise Manufacturing Platform-as-a-Service (PaaS): an Industry 4.0 cloud infrastructure layer that connects shop-floor equipment (PLCs, CNC machines, IoT sensors) through an edge gateway to a cloud engine that hosts a digital twin, ML models and APIs, and syncs bi-directionally with MES/ERP systems. Success for the landing page is a qualified demo request or a sandbox deployment.

## Positioning
"The Operating System for Connected Manufacturing": one platform spanning edge connectivity, a unified data model, analytics and ERP integration, rather than a point solution for one of those layers.

## Operating Context
Evaluators compare DxMIP against their existing PLC estate (Siemens S7, Rockwell), protocols (OPC-UA, MQTT, Modbus TCP), ERP (SAP S/4HANA) and cloud (AWS IoT). They read API specs, run sandboxes, and build business cases for capital approval.

## Capabilities and Constraints
Claims supplied by the user in the brief, and the only ones the page may make:

- System status: operational, 99.99% uptime.
- `< 12ms` edge latency; `40+` native PLC drivers; ISO 27001 / SOC 2.
- Protocol and system compatibility: OPC-UA, MQTT, Modbus TCP, Siemens S7, Rockwell, SAP S/4HANA, AWS IoT.
- Platform modules: Unified Namespace (UNS), Real-Time OEE Telemetry, Predictive Maintenance ML, 3D Digital Twin Engine, Bi-Directional MES/ERP Connectors, Zero-Trust OT/IT Security.
- Deployment tiers: **Edge Pilot** and **Enterprise Fabric**.

Undecided: pricing for either tier. The ROI calculator's coefficients are illustrative modelling assumptions and must be labelled as such on the page.

## Brand Commitments
- Name: **DxMIP**.
- Calls to action: `REQUEST_DEMO`, `Deploy Sandbox`, `Read API Specs`.
- Voice: precise, engineering-grade, specification-like. Short declaratives, units on every number.

## Evidence on Hand
None beyond the claims above. There are no customer names, logos, testimonials, case studies or prices. Do not fabricate any of them.

## Product Principles
1. Specs over slogans: every claim carries a unit, a protocol name or a standard.
2. Show the data path: the product is a pipeline, so the page draws it.
3. Let buyers test the argument: ROI is computed from their inputs, with assumptions shown.
4. Technical and executive readers get equal footing; neither is talked down to.

## Accessibility & Inclusion
WCAG 2.2 AA: text contrast ≥ 4.5:1, keyboard-operable tabs and sliders, visible focus, reduced-motion respected for animated data flow.
