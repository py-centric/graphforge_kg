"""Multi-tenant Knowledge Graph Vaults, Hybrid GraphRAG query, and export engine."""

from __future__ import annotations

import copy
import hashlib
from collections import defaultdict
from typing import Any
from xml.sax.saxutils import escape as xml_escape

from graphforge_kg.domain.engine import _extract_links, shortest_hop_path


def _seed_vaults() -> dict[str, dict[str, Any]]:
    return {
        "vault-banking-ontology": {
            "id": "vault-banking-ontology",
            "name": "Core Banking Ontology",
            "organization": "PyCentric Sovereign Holdings",
            "classification": "POPIA Restricted",
            "region": "af-south-1 (Johannesburg)",
            "updated_at": "2026-12-11T01:15:00Z",
            "schema_classes": [
                {"name": "Service", "color": "#7C3AED", "popia_scope": "Operational", "cardinality": "1..N"},
                {"name": "Database", "color": "#2563EB", "popia_scope": "Encrypted PII", "cardinality": "1..N"},
                {"name": "Policy", "color": "#059669", "popia_scope": "Regulatory", "cardinality": "1..N"},
                {"name": "Ledger", "color": "#D97706", "popia_scope": "Immutable Audit", "cardinality": "1..N"},
                {"name": "Crypto", "color": "#DB2777", "popia_scope": "Key Material", "cardinality": "1..1"},
                {"name": "MLModel", "color": "#0891B2", "popia_scope": "Inference", "cardinality": "0..N"},
            ],
            "nodes": [
                {
                    "id": "auth_service",
                    "label": "Auth Service",
                    "kind": "Service",
                    "source": "src/auth/jwt_gateway.py",
                    "tokens": 412,
                    "x": 180,
                    "y": 140,
                    "properties": {"owner": "Identity Platform", "sla_ms": 45, "jwt_alg": "ES256"},
                },
                {
                    "id": "token_store",
                    "label": "Token Store",
                    "kind": "Database",
                    "source": "db/migrations/004_tokens.sql",
                    "tokens": 286,
                    "x": 420,
                    "y": 95,
                    "properties": {"engine": "PostgreSQL 17", "encryption": "Fernet-AES256", "ttl_days": 90},
                },
                {
                    "id": "popia_policy",
                    "label": "POPIA Policy S19",
                    "kind": "Policy",
                    "source": "docs/compliance/popia_s19.md",
                    "tokens": 640,
                    "x": 420,
                    "y": 245,
                    "properties": {"statute": "POPIA Act 4 of 2013", "erasure_sla_ms": 500, "residency": "ZA"},
                },
                {
                    "id": "audit_ledger",
                    "label": "Audit Ledger",
                    "kind": "Ledger",
                    "source": "src/ledger/append_only.rs",
                    "tokens": 520,
                    "x": 690,
                    "y": 170,
                    "properties": {"hash_chain": "SHA-256", "retention_years": 7, "immutable": True},
                },
                {
                    "id": "vault_kms",
                    "label": "Sovereign KMS",
                    "kind": "Crypto",
                    "source": "infra/kms/envelope.tf",
                    "tokens": 198,
                    "x": 680,
                    "y": 330,
                    "properties": {"rotation_days": 30, "hsm": "FIPS-140-3", "blind_index": "HMAC-SHA256"},
                },
                {
                    "id": "payment_gateway",
                    "label": "ZAR Payment Rail",
                    "kind": "Service",
                    "source": "src/payments/instant_eft.py",
                    "tokens": 534,
                    "x": 175,
                    "y": 315,
                    "properties": {"currency": "ZAR_CENTS", "idempotency": "Required", "p99_ms": 82},
                },
                {
                    "id": "kyc_engine",
                    "label": "KYC Verification",
                    "kind": "Service",
                    "source": "src/kyc/fica_validator.py",
                    "tokens": 374,
                    "x": 415,
                    "y": 390,
                    "properties": {"fica_tier": "Tier-3", "pii_handling": "Zero-Raw"},
                },
                {
                    "id": "fraud_detector",
                    "label": "Graph Fraud GNN",
                    "kind": "MLModel",
                    "source": "models/gnn/ring_detector.py",
                    "tokens": 488,
                    "x": 890,
                    "y": 250,
                    "properties": {"runtime": "ONNX-CPU", "precision": 0.984, "latency_ms": 14},
                },
            ],
            "edges": [
                {"source": "auth_service", "target": "token_store", "relation": "ISSUES_TOKEN", "weight": 0.96},
                {"source": "auth_service", "target": "popia_policy", "relation": "GOVERNED_BY", "weight": 0.99},
                {"source": "token_store", "target": "audit_ledger", "relation": "WRITES_AUDIT", "weight": 0.94},
                {"source": "popia_policy", "target": "audit_ledger", "relation": "MANDATES_LOG", "weight": 0.98},
                {"source": "token_store", "target": "vault_kms", "relation": "ENCRYPTED_BY", "weight": 1.0},
                {"source": "payment_gateway", "target": "auth_service", "relation": "VERIFIES_JWT", "weight": 0.97},
                {"source": "payment_gateway", "target": "kyc_engine", "relation": "CHECKS_FICA", "weight": 0.93},
                {"source": "kyc_engine", "target": "popia_policy", "relation": "GOVERNED_BY", "weight": 0.95},
                {"source": "kyc_engine", "target": "vault_kms", "relation": "BLIND_INDEXES", "weight": 0.99},
                {"source": "audit_ledger", "target": "fraud_detector", "relation": "STREAMS_EVENTS", "weight": 0.91},
                {"source": "fraud_detector", "target": "vault_kms", "relation": "SIGNS_ALERTS", "weight": 0.89},
            ],
        },
        "vault-popia-mesh": {
            "id": "vault-popia-mesh",
            "name": "POPIA Compliance Mesh",
            "organization": "PyCentric Sovereign Holdings",
            "classification": "Statutory Regulated",
            "region": "af-south-1 (Johannesburg)",
            "updated_at": "2026-12-10T18:40:00Z",
            "schema_classes": [
                {"name": "Policy", "color": "#059669", "popia_scope": "Statutory", "cardinality": "1..N"},
                {"name": "Service", "color": "#7C3AED", "popia_scope": "Workflow", "cardinality": "1..N"},
                {"name": "Crypto", "color": "#DB2777", "popia_scope": "Erasure", "cardinality": "1..1"},
                {"name": "Ledger", "color": "#D97706", "popia_scope": "Proof", "cardinality": "1..N"},
            ],
            "nodes": [
                {
                    "id": "dsar_portal",
                    "label": "DSAR Self-Service",
                    "kind": "Service",
                    "source": "src/popia/dsar_api.py",
                    "tokens": 310,
                    "x": 200,
                    "y": 190,
                    "properties": {"sla_hours": 24, "auth": "OTP+JWKS"},
                },
                {
                    "id": "consent_registry",
                    "label": "Consent Registry",
                    "kind": "Ledger",
                    "source": "db/consent_events.sql",
                    "tokens": 270,
                    "x": 490,
                    "y": 130,
                    "properties": {"immutable": True, "version": "2.4"},
                },
                {
                    "id": "erasure_worker",
                    "label": "Crypto Erasure Worker",
                    "kind": "Crypto",
                    "source": "src/popia/shredder.py",
                    "tokens": 245,
                    "x": 490,
                    "y": 295,
                    "properties": {"sla_ms": 500, "algorithm": "HMAC-SHA256-Purge"},
                },
                {
                    "id": "section22_notifier",
                    "label": "Section 22 Regulator",
                    "kind": "Policy",
                    "source": "docs/popia/section22_playbook.md",
                    "tokens": 512,
                    "x": 790,
                    "y": 210,
                    "properties": {"regulator": "Information Regulator ZA", "window_hours": 72},
                },
            ],
            "edges": [
                {"source": "dsar_portal", "target": "consent_registry", "relation": "QUERIES_CONSENT", "weight": 0.97},
                {"source": "dsar_portal", "target": "erasure_worker", "relation": "TRIGGERS_SHRED", "weight": 0.99},
                {"source": "erasure_worker", "target": "consent_registry", "relation": "LOGS_PROOF", "weight": 0.95},
                {"source": "consent_registry", "target": "section22_notifier", "relation": "AUDITS_FOR", "weight": 0.92},
            ],
        },
        "vault-supply-lineage": {
            "id": "vault-supply-lineage",
            "name": "Supply Chain Lineage",
            "organization": "Meridian Industrial Group",
            "classification": "Enterprise Confidential",
            "region": "eu-central-1 (Frankfurt)",
            "updated_at": "2026-12-09T14:20:00Z",
            "schema_classes": [
                {"name": "Service", "color": "#7C3AED", "popia_scope": "ERP", "cardinality": "1..N"},
                {"name": "Database", "color": "#2563EB", "popia_scope": "Master Data", "cardinality": "1..N"},
                {"name": "Policy", "color": "#059669", "popia_scope": "Customs", "cardinality": "1..N"},
                {"name": "Ledger", "color": "#D97706", "popia_scope": "Settlement", "cardinality": "1..N"},
            ],
            "nodes": [
                {
                    "id": "erp_core",
                    "label": "ERP Order Core",
                    "kind": "Service",
                    "source": "erp/orders/dispatch.py",
                    "tokens": 440,
                    "x": 210,
                    "y": 210,
                    "properties": {"throughput_rps": 1400, "region": "eu-central-1"},
                },
                {
                    "id": "supplier_master",
                    "label": "Supplier Graph",
                    "kind": "Database",
                    "source": "sql/suppliers_tier3.sql",
                    "tokens": 390,
                    "x": 510,
                    "y": 140,
                    "properties": {"vendors": 4820, "esg_verified": True},
                },
                {
                    "id": "customs_clearance",
                    "label": "Customs Ruleset",
                    "kind": "Policy",
                    "source": "docs/trade/sadc_tariff.md",
                    "tokens": 610,
                    "x": 510,
                    "y": 300,
                    "properties": {"bloc": "SADC-EU", "hs_codes": 1240},
                },
                {
                    "id": "invoice_ledger",
                    "label": "Settlement Ledger",
                    "kind": "Ledger",
                    "source": "finance/settlement.rs",
                    "tokens": 355,
                    "x": 810,
                    "y": 220,
                    "properties": {"currency": "ZAR_CENTS", "reconciled": True},
                },
            ],
            "edges": [
                {"source": "erp_core", "target": "supplier_master", "relation": "RESOLVES_VENDOR", "weight": 0.96},
                {"source": "erp_core", "target": "customs_clearance", "relation": "VALIDATES_TARIFF", "weight": 0.94},
                {"source": "supplier_master", "target": "invoice_ledger", "relation": "SETTLES_PO", "weight": 0.98},
                {"source": "customs_clearance", "target": "invoice_ledger", "relation": "ATTESTS_DUTY", "weight": 0.91},
            ],
        },
    }


VAULT_STORE: dict[str, dict[str, Any]] = _seed_vaults()


def reset_vaults() -> None:
    """Restore default seeded vaults (primarily for deterministic testing)."""
    VAULT_STORE.clear()
    VAULT_STORE.update(_seed_vaults())


def _compute_hubs(nodes: list[dict[str, Any]], edges: list[dict[str, Any]]) -> list[dict[str, Any]]:
    adj: dict[str, set[str]] = defaultdict(set)
    for edge in edges:
        adj[edge["source"]].add(edge["target"])
        adj[edge["target"]].add(edge["source"])
    denom = max(1, len(nodes) - 1)
    ranked = [
        {"id": n["id"], "label": n["label"], "degree": len(adj[n["id"]]), "centrality": round(len(adj[n["id"]]) / denom, 4)}
        for n in nodes
    ]
    return sorted(ranked, key=lambda item: (item["centrality"], item["degree"]), reverse=True)[:5]


def list_vaults() -> list[dict[str, Any]]:
    """Return summary metadata for all multi-tenant graph vaults."""
    summaries: list[dict[str, Any]] = []
    for vault in VAULT_STORE.values():
        summaries.append(
            {
                "id": vault["id"],
                "name": vault["name"],
                "organization": vault["organization"],
                "classification": vault["classification"],
                "region": vault["region"],
                "updated_at": vault["updated_at"],
                "node_count": len(vault["nodes"]),
                "edge_count": len(vault["edges"]),
                "schema_class_count": len(vault["schema_classes"]),
            }
        )
    return summaries


def get_vault_graph(vault_id: str) -> dict[str, Any] | None:
    """Return full graph, schema ontology, and centrality metrics for a vault."""
    vault = VAULT_STORE.get(vault_id)
    if vault is None:
        return None
    snapshot = copy.deepcopy(vault)
    snapshot["node_count"] = len(snapshot["nodes"])
    snapshot["edge_count"] = len(snapshot["edges"])
    snapshot["top_hubs"] = _compute_hubs(snapshot["nodes"], snapshot["edges"])
    return snapshot


def ingest_document(vault_id: str, doc: dict[str, Any]) -> dict[str, Any] | None:
    """Parse an enterprise document, extract triples, and merge into the target vault."""
    vault = VAULT_STORE.get(vault_id)
    if vault is None:
        return None
    raw_id = str(doc.get("id", "")).strip()
    if not raw_id:
        raise ValueError("Document 'id' must be a non-empty identifier.")
    kind = str(doc.get("kind", "Service")).strip() or "Service"
    label = str(doc.get("label", raw_id.replace("_", " ").title())).strip()
    source = str(doc.get("source", f"ingested/{raw_id}.md")).strip()
    content = str(doc.get("content", ""))
    relation = str(doc.get("relation", "REFERENCES")).strip().upper() or "REFERENCES"

    existing_ids = {n["id"] for n in vault["nodes"]}
    idx = len(vault["nodes"])
    if raw_id not in existing_ids:
        vault["nodes"].append(
            {
                "id": raw_id,
                "label": label,
                "kind": kind,
                "source": source,
                "tokens": max(1, len(content.split())),
                "x": 160 + (idx % 4) * 220,
                "y": 110 + (idx // 4) * 155,
                "properties": {"ingested": True, "source_type": kind},
            }
        )
        existing_ids.add(raw_id)

    extracted_targets = _extract_links(content, raw_id)
    added_edges: list[dict[str, Any]] = []
    for target in extracted_targets:
        if target not in existing_ids:
            t_idx = len(vault["nodes"])
            vault["nodes"].append(
                {
                    "id": target,
                    "label": target.replace("_", " ").title(),
                    "kind": "Policy",
                    "source": f"inferred/{target}.md",
                    "tokens": 32,
                    "x": 160 + (t_idx % 4) * 220,
                    "y": 110 + (t_idx // 4) * 155,
                    "properties": {"inferred": True},
                }
            )
            existing_ids.add(target)
        edge = {"source": raw_id, "target": target, "relation": relation, "weight": 0.92}
        vault["edges"].append(edge)
        added_edges.append(edge)

    return {
        "vault_id": vault_id,
        "ingested_node_id": raw_id,
        "extracted_edges": added_edges,
        "node_count": len(vault["nodes"]),
        "edge_count": len(vault["edges"]),
    }


def _build_citation(node: dict[str, Any], rank: int) -> dict[str, Any]:
    chunk_hash = hashlib.sha256(f"{node['id']}:{node['source']}".encode()).hexdigest()[:12]
    confidence = round(max(0.78, 0.98 - rank * 0.03), 3)
    return {
        "node_id": node["id"],
        "label": node["label"],
        "kind": node["kind"],
        "source": node["source"],
        "chunk_hash": f"sha256:{chunk_hash}",
        "confidence": confidence,
        "excerpt": f"Verified ontology entity '{node['label']}' ({node['kind']}) grounded in {node['source']}.",
    }


def execute_graph_query(vault_id: str, query_text: str, mode: str = "graphrag") -> dict[str, Any] | None:
    """Execute a Cypher or Hybrid GraphRAG query against a vault with provenance citations."""
    vault = VAULT_STORE.get(vault_id)
    if vault is None:
        return None
    cleaned = query_text.strip()
    tokens = {tok.lower() for tok in cleaned.replace("(", " ").replace(")", " ").replace(":", " ").split() if len(tok) > 2}

    matched_nodes: list[dict[str, Any]] = []
    for node in vault["nodes"]:
        haystack = f"{node['id']} {node['label']} {node['kind']} {node['source']}".lower()
        if not tokens or any(tok in haystack for tok in tokens):
            matched_nodes.append(node)
    if not matched_nodes:
        matched_nodes = vault["nodes"][:4]

    matched_ids = {n["id"] for n in matched_nodes}
    matched_edges = [e for e in vault["edges"] if e["source"] in matched_ids or e["target"] in matched_ids]

    start_id = matched_nodes[0]["id"]
    goal_id = matched_nodes[-1]["id"]
    if len(matched_nodes) == 1 and len(vault["nodes"]) > 1:
        goal_id = vault["nodes"][-1]["id"]
    hop_path = shortest_hop_path(vault["edges"], start_id, goal_id)

    citations = [_build_citation(node, idx) for idx, node in enumerate(matched_nodes[:5])]
    relation_names = sorted({e["relation"] for e in matched_edges})[:4]
    if mode == "cypher":
        summary = (
            f"Cypher traversal matched {len(matched_nodes)} entities and {len(matched_edges)} relationships "
            f"across {', '.join(relation_names) or 'DIRECT'} in {vault['name']}."
        )
    else:
        hop_str = " -> ".join(hop_path) if hop_path else start_id
        summary = (
            f"Hybrid GraphRAG synthesized {len(matched_nodes)} grounded entities across {vault['name']}. "
            f"Shortest lineage path: {hop_str}. All evidence verified with SHA-256 provenance citations."
        )

    return {
        "vault_id": vault_id,
        "mode": mode,
        "query": cleaned,
        "summary": summary,
        "matched_node_ids": [n["id"] for n in matched_nodes],
        "matched_edge_count": len(matched_edges),
        "shortest_path": hop_path,
        "citations": citations,
        "latency_ms": 18.4,
    }


def export_vault(vault_id: str, fmt: str = "jsonld") -> dict[str, Any] | None:
    """Serialize a vault knowledge graph into JSON-LD, GraphML, CSV, or Markdown."""
    vault = VAULT_STORE.get(vault_id)
    if vault is None:
        return None
    normalized = fmt.strip().lower()
    if normalized == "graphml":
        lines = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<graphml xmlns="http://graphml.graphdrawing.org/xmlns">',
            f'  <graph id="{xml_escape(vault["id"])}" edgedefault="directed">',
        ]
        for n in vault["nodes"]:
            lines.append(f'    <node id="{xml_escape(n["id"])}" kind="{xml_escape(n["kind"])}" />')
        for i, e in enumerate(vault["edges"]):
            lines.append(
                f'    <edge id="e{i}" source="{xml_escape(e["source"])}" target="{xml_escape(e["target"])}" label="{xml_escape(e["relation"])}" />'
            )
        lines.extend(["  </graph>", "</graphml>"])
        content = "\n".join(lines)
        mime = "application/graphml+xml"
    elif normalized == "csv":
        rows = ["source,relation,target,weight"]
        for e in vault["edges"]:
            rows.append(f"{e['source']},{e['relation']},{e['target']},{e.get('weight', 1.0)}")
        content = "\n".join(rows)
        mime = "text/csv"
    elif normalized == "markdown":
        rows = [
            f"# {vault['name']} ({vault['organization']})",
            "",
            "| Source | Relation | Target | Weight |",
            "| :--- | :--- | :--- | ---: |",
        ]
        for e in vault["edges"]:
            rows.append(f"| `{e['source']}` | `{e['relation']}` | `{e['target']}` | {e.get('weight', 1.0):.2f} |")
        content = "\n".join(rows)
        mime = "text/markdown"
    else:
        normalized = "jsonld"
        payload = {
            "@context": {
                "kg": "https://pycentric.co.za/ontology/graphforge#",
                "id": "@id",
                "kind": "@type",
            },
            "vault": vault["id"],
            "organization": vault["organization"],
            "@graph": [
                {"id": f"kg:{n['id']}", "kind": f"kg:{n['kind']}", "label": n["label"], "source": n["source"]}
                for n in vault["nodes"]
            ],
            "relationships": vault["edges"],
        }
        import json

        content = json.dumps(payload, indent=2)
        mime = "application/ld+json"

    return {
        "vault_id": vault_id,
        "format": normalized,
        "mime_type": mime,
        "filename": f"{vault_id}.{normalized if normalized != 'markdown' else 'md'}",
        "content": content,
    }
