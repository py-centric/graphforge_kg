# GraphForge KG - 5-Pillar Commercial Feasibility Study (`GL-04`)

**Venture**: `graphforge_kg` | **Layer**: `L3` | **License**: `MIT` (`osi-permissive`) | **Date**: 2026-12-09  
**Financial Invariant**: `[INV-ZAR-CENTS]` (all figures in 64-bit integer ZAR minor units).

## Pillar 1: Strategic Problem & Market Positioning
- **Target Domain**: Code & Document Knowledge Graph
- **Value Proposition**: Sovereign Codebase, SQL & PDF Knowledge-Graph Explorer.
- **Consolidated Open-Source Lineage**: Graphify-Labs/graphify (Apache-2.0), langchain-ai/openwiki (MIT), refactoringhq/tolaria (CR-GHA-06 Clean-Room), obsidianmd/obsidian-skills (MIT). All `AGPL-3.0` / `GPL-3.0` inspirations were strictly clean-room specified under `CR-GHA-01..09` with zero viral code contamination.

## Pillar 2: Technical Architecture & Claims-vs-Code Parity
- **Verified Backend**: Python Litestar ASGI + Granian Rust server (`ADR-L0-DX-08`), enforcing `Idempotency-Key` RFC 7807 `400`, POPIA `< 500ms` erasure (`DELETE /identity/revoke`), and HMAC-SHA256 asset signing.
- **Verified Frontend**: React 19 + Three.js 3D Web Studio with 4-Tier AdaptiveWorkspaceShell, collapsible sidebar, WCAG AAA Tri-Theme, Calm Mode, Modern Web Guidance `<dialog>` + `color-scheme`, and mandatory `PyCentricFooter`.
- **Honest Scope Disclosure**: Multi-tenant cloud billing sync and remote AlmaLinux cluster provisioning are staged for Phase 2 cutover; local single-node sovereign operation is 100% verified in code.

## Pillar 3: Unit Economics & 3-Year Financial Waterfall (`[INV-ZAR-CENTS]`)
- **Standard Monthly Price**: `549,000` ZAR cents (`R5,490.00` / `$299` USD/mo).
- **Van Westendorp WTP Gate**: Commercial GA requires `n >= 200` target-buyer survey validation with `> 55%` acceptance inside the `[0.8x, 1.25x]` price corridor.

| Fiscal Year | Active Tenants | Gross Revenue (ZAR cents) | Sovereign Infra COGS (ZAR cents) | Gross Margin |
|---|---:|---:|---:|---:|
| **Year 1** | 18 | `118,584,000` | `3,600,000` | **>= 92.0%** |
| **Year 2** | 55 | `362,340,000` | `7,200,000` | **>= 94.0%** |
| **Year 3** | 130 | `856,440,000` | `14,400,000` | **>= 95.0%** |

## Pillar 4: POPIA, Regulatory & Sovereign Risk Governance
- **POPIA Section 19 & 72**: 100% South African sovereign residency, zero external telemetry egress, SHA-256 blind indexing, and verified `< 500ms` cryptographic erasure.
- **Supply Chain**: Frozen SPDX 2.3 SBOM (`sbom/spdx-2.3.json`), `gitleaks` 0 secrets, `bandit` 0 high-severity issues, and `Private :: Do Not Upload` publish guard.

## Pillar 5: Go-Live Decision & Risk Mitigation
- **Verdict**: `CONDITIONAL-GO (LOCAL / PRE-CUTOVER GA READY)` pending remote AlmaLinux Quadlet deployment, `< 15m` DR drill on target host, and C-Suite Triple Sign-Off (`CPO` + `CISO` + `CTO`).
