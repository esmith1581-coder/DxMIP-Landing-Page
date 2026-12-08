# Landing page evidence

Every claim on the landing page, and every element of the `// 01_ARCHITECTURE` graphic, traces to the DxMIP application repository `esmith1581-coder/DxMIP` (inspected at commit `7a60337`). Paths are relative to that repository. "Quote Engine", "Price Engine" and "Rules Engine" are commercial labels; the repository names are given alongside.

## Architecture graphic

| Element | Repository basis | Evidence |
| --- | --- | --- |
| Drawings (PDF · RFQ) | M06 drawing submissions | `docs/contracts/quoting.md` (`POST /drawing-submissions`, `POST /drawings`); `docs/operations/m06-estimator-browser.md` |
| Price lists (CSV · rate tables) | Price list import, rate tables | `docs/contracts/quoting.md` § Price list import; rate-table routes |
| Shop floor (QR scans · photos) | Capture scans; quality inspection images | `docs/mobile-operator.md`; `docs/modules/quality-inspection.md` |
| Capture & review: AI-assisted, a person confirms | Drawing interpretation + attested parts review; price import preview + confirm; scan receipt + explicit Start/Complete; vision findings + manager disposition | `docs/contracts/quoting.md` (approval blockers `parts-review-required`, `attestation-required`); `docs/decisions/capture-manufacturing.md` ("Capture is observation only. It never transitions production"); `hub/app/Modules/Quality/README.md` |
| EventBus · outbox | `EventBus`, `outbox` table, `dxmip:outbox` relay | `packages/platform/src/Messaging/EventBus.php`; `packages/platform/README.md` |
| Price Engine (own node) and Quote Engine | M06 quotation module (`hub/app/Modules/Quoting`: `QuoteDrafts`, `EstimatePricing`, `RatePricing`, `ProposalPricing`); `hub/resources/js/modules/quoting-estimation/pricing/engine.ts` | `docs/contracts/quoting.md` |
| Rules Engine (versioned · approved) | Decision & Rules service (`hub/app/Modules/Decision`) | `DecisionEngine::evaluate`; publication with `commercial.rules.approve` in `docs/contracts/quoting.md`; `hub/resources/js/platform/rules/RuleSets.tsx` (draft, test, publish) |
| Quality · Production | M04 Quality, M02 Manufacturing/Capture | `docs/modules/quality-inspection.md`; `docs/mobile-operator.md`; `docs/owner-walkthrough.md` |
| Approvals · Audit trail | Workflow, Human Task, Audit services; quote approval endpoint | `hub/app/Modules/Workflow/README.md`; `docs/architecture.md`; `POST /drafts/{id}/approval` |

Price Engine and Rules Engine both feed the Quote Engine, marked **deterministic**: pricing is a "fixed pricing calculation with versioned parameters" with pinned catalogue snapshots (`docs/contracts/quoting.md`), and rules use "the same bounded deterministic evaluation language" (`hub/app/Modules/Quality/README.md`) evaluated against an exact published version (`DecisionEngine::evaluate`).

Paths: *Drawing to Quote* follows the browser runbook (`m06-estimator-browser.md` steps 1–13). *Shop Floor* follows `owner-walkthrough.md` steps 2–9 and the Quality approval flow in `hub/app/Modules/Quality/README.md`. *Shared Rules*: quote discount policy (`docs/contracts/quoting.md`), `QualityEvaluation.php` using `RuleEvaluator`, and workflow `decision` steps (`hub/app/Modules/Workflow/README.md`).

## Page claims

| Claim | Evidence |
| --- | --- |
| AI reads the drawing; conflicts, unstated specifications, customer questions, exclusions flagged | `m06-estimator-browser.md` step 5 (drawing register); `CABINET-INTERPRETATION-PROFILE.md` |
| Interpretation profile is cabinet-specific today | `docs/modules/quoting-estimation.md` ("accepts one cabinet PDF … cabinet interpretation profile") |
| Estimator corrects quantities, converts units, replaces matches, adds parts, attests | `m06-estimator-browser.md` step 8–10 |
| Pricing: catalogue, rate tables, pricing set with margin, coefficients, rounding, minimum, VAT | `docs/contracts/quoting.md` ("The pricing set defines the currency, available policies and default commission, category coefficients, rounding, minimum, VAT and discount") |
| Breakdown names the rule version | `hub/resources/js/modules/quoting-estimation/README.md` ("The quote breakdown names the applied discount rule, its version, facts and amount") |
| Approval blocked by missing price, unattested review, missing customer name; rationale recorded | `docs/contracts/quoting.md` approval blockers |
| Customer proposal, print or save as PDF | `hub/resources/js/modules/quoting-estimation/README.md` |
| Totals provisional until attested; manual-entry fallback | `m06-estimator-browser.md` steps 9 and manual-entry fallback |
| Saved revisions keep prices; import reaches a quote only on refresh | `docs/contracts/quoting.md` § Effect on quotes |
| CSV price list validated and previewed before change | `docs/contracts/quoting.md` § Preview, confirmation and retry |
| Rules drafted, tested on sample facts, published by approver, immutable | `RuleSets.tsx`; `docs/contracts/quoting.md` § Policy contract |
| Quality: photos, findings, GO / review / NO-GO, manager disposition | `hub/app/Modules/Quality/README.md`; `QualityEvaluation.php` |
| Production: orders, ordered operations, QR labels, phone scan, confirm start/complete, office status and history | `docs/owner-walkthrough.md`; `docs/mobile-operator.md` |
| Single sign-on, server-checked permissions | `packages/platform/README.md` § Authentication; `AGENTS.md` |
| Tenant isolation down to the database row | `docs/operations/platform-overview.md` ("PostgreSQL row-level security still applies"); `docs/architecture/tenant-module-entitlements.md` |
| Modules switched on per tenant | `docs/architecture/tenant-module-entitlements.md` |
| Audit trail: who, when, correlated request | Event envelope `actor_id`, `occurred_at`, `correlation_id` in `packages/platform/README.md` |

## Not claimed

Production planning (module status `planned`), capacity planning (no module), machine integration, supplier, financial and analytics modules, and customer ERP or hardware adapters (`docs/architecture/frontend-integration-map.md`: "not operational"). Quality inspection profiles are marked illustrative and live vision inference is a remaining release gate, so the page describes the workflow, not model accuracy.
