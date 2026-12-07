# `// 01_ARCHITECTURE` graphic: evidence

Each element and path drawn in the landing page's architecture graphic traces to the DxMIP application repository, `esmith1581-coder/DxMIP` (inspected at commit `7a60337`). Paths below are relative to that repository. "Commercial name" is the label the landing page uses; "Repository name" is what the code and docs call it.

## Components drawn

| Graphic element | Commercial name | Repository name | Evidence |
| --- | --- | --- | --- |
| Top frame | Your existing enterprise (ERP, spreadsheets, other systems) | Customer systems / source data | `docs/architecture/customer-tenant-interfaces.md` (data path begins "Customer source → tenant-bound adapter connection"); `scripts/export-customer-tenant-diagram.mjs` node `sources` "CUSTOMER SYSTEMS: ERP / files / cameras / machines". Price lists from spreadsheets: `docs/contracts/quoting.md` § Price list import (CSV). |
| Middle block | Connector & Adaptation Layer | Replaceable adapters; Integration service; connector contract v1 | `packages/connector/README.md`; `docs/architecture.md` ("`packages/connector` contains connector contracts"); diagram node `adapter` "REPLACEABLE ADAPTERS: Connections / mappings / canonical IDs"; module READMEs list the "Integration & Adaptation" Hub dependency. |
| Bus line | EventBus · Transactional outbox | `EventBus`, `outbox` table, `dxmip:outbox` publisher | `packages/platform/src/Messaging/EventBus.php` (inserts into `outbox`); `packages/platform/README.md` ("Call it in the SAME transaction as business changes"); `docs/architecture.md` § Message and state ownership. |
| Lower frame | DxMIP Hub & domain Spokes | Shared Hub services; Domain Spokes | `docs/architecture.md` (service table; "Spokes will own production orders, suppliers, quality models, and domain mappings"); `docs/architecture/customer-tenant-interfaces.md` ("Reusable Domain Spokes own business semantics; shared Hub services own execution mechanisms"). |
| Node | Quote Engine (+ Price Engine) | M06 quotation module (`hub/app/Modules/Quoting`): `EstimatePricing`, `RatePricing`, `ProposalPricing`, `QuoteDrafts`; frontend `modules/quoting-estimation/pricing/engine.ts` | `docs/contracts/quoting.md` ("The quotation module owns its catalogue, rate tables, pricing sets, draft revisions and calculation evidence"; "fixed pricing calculation with versioned parameters"). |
| Node | Rules Engine | Decision & Rules service (`hub/app/Modules/Decision`: `DecisionEngine`, `RuleEvaluator`, `RuleSchemas`) | `DecisionEngine::evaluate` resolves the tenant's published rule version, records `decision_evaluations` and publishes `decision.evaluated`; `docs/contracts/quoting.md` § Decision & Rules discount policy (draft → publication with `commercial.rules.approve`). |
| Node | Domain Spokes: quality · planning | Quality domain; Production Planning module | `hub/app/Modules/Quality/README.md`; `hub/resources/js/modules/production-planning/README.md` (Hub dependencies include Decision & Rules). |
| Node | Approvals · Audit trail | Workflow, Human Task and Audit services | `hub/app/Modules/Workflow/README.md` (linear `decision` and `approval` steps); `docs/architecture.md` service table (human-task, audit). |

## Paths drawn

| Tab | Path | Evidence |
| --- | --- | --- |
| Extend your ERP | Existing systems → adapters → Hub (EventBus/outbox) → Quote Engine and Spokes | Data path in `docs/architecture/customer-tenant-interfaces.md`: "Customer source → tenant-bound adapter connection → canonical schema/identity validation → domain-owned state/evidence → normalized facts → exact-version decision → explicit workflow/approval". Outbox: `EventBus.php`. |
| Quote · Price · Rules | Quote Engine → Rules Engine → Approvals | `docs/contracts/quoting.md`: a pricing-set revision can opt into a published discount policy; "M06 calls `POST /decisions` with `require_published: true`"; `POST /drafts/{id}/approval` records approval with rationale against the current revision. |
| Shared rules | Rules Engine → Quote Engine and Spokes; → Approvals | Quoting: discount policy (above). Quality: `hub/app/Modules/Quality/QualityEvaluation.php` uses `RuleEvaluator` ("the portable Hub RuleEvaluator applies the same bounded deterministic evaluation language"). Workflow: decision steps reference `rule_key` / `rule_version`. Tenant scope: `DecisionEngine` filters every rule by `tenant_id`. |

## Concepts investigated

| Concept | Finding | How the page uses it |
| --- | --- | --- |
| Hub-and-spoke | Verified as the architectural model. Most domain Spokes are documented as partial/future scope (`docs/system-inventory.md`). | Drawn as "Hub & domain Spokes". |
| Connector and Adaptation Layer | Verified as a contract and boundary. `docs/architecture/frontend-integration-map.md`: "Trello, ERP and hardware adapters are not operational"; only a reference connector exists. | Drawn as an architectural layer. No named ERP connector is claimed. |
| Technology and hardware independence | **Not stated** in the repository. Nearest evidence: "UI must not know customer ERP or hardware details" (`AGENTS.md`), "replaceable adapters", replaceable vision provider contract. | Not claimed. The page says only "replaceable adapters". |
| Canonical manufacturing events | **Not found** under that name. The repository has "canonical facts" from adapters and a versioned JSON event envelope (`packages/platform/README.md` § Envelope). | Not claimed. The graphic says "canonical facts". |
| Internal EventBus | Verified (`EventBus.php`). | Drawn. |
| Database outbox pattern | Verified (`EventBus::store` inserts into `outbox`; `PublishOutbox` console command; ADR `docs/decisions/capture-manufacturing.md`). | Drawn as "transactional outbox". |
| Quote Engine / Price Engine / Rules Engine | Verified as the quotation module, its pricing calculation and the Decision & Rules service. The names "Quote Engine", "Price Engine" and "Rules Engine" are commercial labels; the code uses the names in the table above. | Drawn with commercial labels. |
| Tenant-defined business rules | Verified: rules are stored per tenant and key, versioned, published by an approver and evaluated against the tenant's published version. Governed import/simulation of customer rule files is a documented proposal, not implemented. | Described as tenant-defined, versioned, approved rules. Import/simulation is not claimed. |

## Gaps between positioning and repository status

The product definition in `PRODUCT.md` is authoritative for commercial positioning, so the page presents all six use cases as existing. For the record, the repository at the inspected commit documents:

- `hub/resources/js/modules/production-planning/module.ts`: `"status": "stub"`, `"implementationStatus": "planned"`.
- No capacity-planning module was found.
- Quality inspection profiles are marked "illustrative pending Verde acceptance".
- Customer ERP and hardware adapters are "Planned … not operational".

The page makes no technical claims about these areas beyond the verified architecture above.
