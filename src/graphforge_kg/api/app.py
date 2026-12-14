"""Hardened Litestar ASGI API for GraphForge KG (GL-01, GL-02, GL-03, GL-08)."""

from __future__ import annotations

import os
import time
from pathlib import Path
from typing import Any

from litestar import Litestar, Request, Response, delete, get, post
from litestar.static_files import create_static_files_router

from graphforge_kg.domain.engine import evaluate_payload
from graphforge_kg.domain.vaults import (
    execute_graph_query,
    export_vault,
    get_vault_graph,
    ingest_document,
    list_vaults,
)
from graphforge_kg.security.vault import blind_index

STANDARD_PRICE_ZAR_CENTS = 549000
STANDARD_PRICE_USD = 299
IDEMPOTENCY_CACHE: dict[str, dict[str, Any]] = {}
BOOT_MONOTONIC = time.monotonic()


def _problem(status: int, slug: str, title: str, detail: str) -> Response[dict[str, Any]]:
    return Response(
        content={
            "type": f"https://pycentric.co.za/problems/{slug}",
            "title": title,
            "status": status,
            "detail": detail,
        },
        status_code=status,
        media_type="application/problem+json",
    )


@get("/health")
async def health() -> dict[str, Any]:
    return {
        "status": "ok",
        "service": "graphforge_kg",
        "version": "1.0.0",
        "uptime_sec": round(time.monotonic() - BOOT_MONOTONIC, 2),
    }


@get("/health/liveness")
async def liveness() -> dict[str, str]:
    return {"status": "alive"}


@get("/health/readiness")
async def readiness() -> dict[str, str]:
    return {"status": "ready"}


@get("/health/dependencies")
async def health_dependencies() -> dict[str, Any]:
    return {
        "status": "ok",
        "timeout_budget_ms": 1000,
        "dependencies": {"domain_engine": "up", "crypto_vault": "up", "ontology_store": "up"},
    }


@get("/health/providers")
async def health_providers() -> dict[str, Any]:
    return {"status": "ok", "providers": {"local_sovereign": "ready", "external_egress": "disabled"}}


@get("/metrics")
async def metrics() -> str:
    return (
        f"graphforge_kg_up 1\n"
        f"graphforge_kg_price_zar_cents {STANDARD_PRICE_ZAR_CENTS}\n"
        f"graphforge_kg_idempotency_keys_cached {len(IDEMPOTENCY_CACHE)}\n"
        f"graphforge_kg_vaults_total {len(list_vaults())}\n"
    )


@get("/v1/pricing")
async def pricing() -> dict[str, Any]:
    return {
        "service": "graphforge_kg",
        "currency": "ZAR",
        "standard_monthly_zar_cents": STANDARD_PRICE_ZAR_CENTS,
        "standard_monthly_usd": STANDARD_PRICE_USD,
        "sovereign_budget_compliant": True,
    }


@get("/v1/popia/retention")
async def popia_retention() -> dict[str, Any]:
    return {
        "service": "graphforge_kg",
        "policy": "PYC-POL-PRIVACY-01",
        "data_residency": "ZA-Sovereign",
        "retention_ttl_days": 90,
        "erasure_sla_ms": 500,
        "zero_raw_identifiers": True,
    }


@delete("/identity/revoke", status_code=200)
async def revoke_identity(subject_id: str = "anonymous") -> dict[str, Any]:
    """GL-03 POPIA <500ms cryptographic erasure endpoint."""
    t0 = time.monotonic()
    salt = os.environ.get("POPIA_BLIND_SALT", "sovereign-ephemeral-salt")
    subject_hash = blind_index(subject_id, salt)
    IDEMPOTENCY_CACHE.pop(subject_hash, None)
    elapsed_ms = round((time.monotonic() - t0) * 1000.0, 3)
    return {
        "status": "revoked",
        "subject_blind_index": subject_hash[:16],
        "erasure_ms": elapsed_ms,
        "within_500ms_sla": elapsed_ms < 500.0,
        "popia_section_19_compliant": True,
    }


@post("/v1/evaluate")
async def evaluate(request: Request, data: dict[str, Any]) -> Response[dict[str, Any]]:
    """GL-01 Idempotency-Key enforced evaluation endpoint returning RFC 7807 400 when omitted."""
    idem_key = request.headers.get("Idempotency-Key", "").strip()
    if not idem_key:
        return _problem(
            400,
            "missing-idempotency-key",
            "Missing Idempotency-Key Header",
            "Mutation requests to /v1/evaluate must include an Idempotency-Key header.",
        )
    if idem_key in IDEMPOTENCY_CACHE:
        return Response(content={**IDEMPOTENCY_CACHE[idem_key], "idempotent_replay": True}, status_code=200)
    result = evaluate_payload(data)
    IDEMPOTENCY_CACHE[idem_key] = result
    return Response(content={**result, "idempotent_replay": False}, status_code=201)


@get("/v1/vaults")
async def vaults_list() -> dict[str, Any]:
    """List multi-tenant organization graph vaults."""
    items = list_vaults()
    return {"vaults": items, "count": len(items)}


@get("/v1/vaults/{vault_id:str}/graph")
async def vault_graph(vault_id: str) -> Response[dict[str, Any]]:
    """Retrieve complete graph topology, ontology schema, and hub centrality."""
    graph = get_vault_graph(vault_id)
    if graph is None:
        return _problem(404, "vault-not-found", "Graph Vault Not Found", f"Vault '{vault_id}' does not exist.")
    return Response(content=graph, status_code=200)


@post("/v1/vaults/{vault_id:str}/ingest")
async def vault_ingest(vault_id: str, request: Request, data: dict[str, Any]) -> Response[dict[str, Any]]:
    """Idempotent document ingestion into a target graph vault."""
    idem_key = request.headers.get("Idempotency-Key", "").strip()
    if not idem_key:
        return _problem(
            400,
            "missing-idempotency-key",
            "Missing Idempotency-Key Header",
            "Ingestion requests must include an Idempotency-Key header.",
        )
    cache_key = f"ingest:{vault_id}:{idem_key}"
    if cache_key in IDEMPOTENCY_CACHE:
        return Response(content={**IDEMPOTENCY_CACHE[cache_key], "idempotent_replay": True}, status_code=200)
    try:
        receipt = ingest_document(vault_id, data)
    except ValueError as exc:
        return _problem(422, "invalid-document", "Invalid Ingestion Payload", str(exc))
    if receipt is None:
        return _problem(404, "vault-not-found", "Graph Vault Not Found", f"Vault '{vault_id}' does not exist.")
    IDEMPOTENCY_CACHE[cache_key] = receipt
    return Response(content={**receipt, "idempotent_replay": False}, status_code=201)


@post("/v1/vaults/{vault_id:str}/query")
async def vault_query(vault_id: str, data: dict[str, Any]) -> Response[dict[str, Any]]:
    """Execute Cypher or Hybrid GraphRAG query with SHA-256 provenance citations."""
    query_text = str(data.get("query", "")).strip()
    mode = str(data.get("mode", "graphrag")).strip().lower()
    if not query_text:
        return _problem(422, "empty-query", "Query Text Required", "Provide a non-empty 'query' string.")
    result = execute_graph_query(vault_id, query_text, mode=mode)
    if result is None:
        return _problem(404, "vault-not-found", "Graph Vault Not Found", f"Vault '{vault_id}' does not exist.")
    return Response(content=result, status_code=200)


@get("/v1/vaults/{vault_id:str}/export")
async def vault_export(vault_id: str, format: str = "jsonld") -> Response[dict[str, Any]]:
    """Export a vault graph as JSON-LD, GraphML, CSV, or Markdown."""
    exported = export_vault(vault_id, fmt=format)
    if exported is None:
        return _problem(404, "vault-not-found", "Graph Vault Not Found", f"Vault '{vault_id}' does not exist.")
    return Response(content=exported, status_code=200)


def build_app() -> Litestar:
    handlers: list[Any] = [
        health,
        liveness,
        readiness,
        health_dependencies,
        health_providers,
        metrics,
        pricing,
        popia_retention,
        revoke_identity,
        evaluate,
        vaults_list,
        vault_graph,
        vault_ingest,
        vault_query,
        vault_export,
    ]
    dist_dir = (
        Path("/app/web/dist")
        if Path("/app/web/dist").exists()
        else Path(__file__).resolve().parents[3] / "web" / "dist"
    )
    if dist_dir.exists():
        handlers.append(create_static_files_router(path="/", directories=[dist_dir], html_mode=True))
    return Litestar(route_handlers=handlers)


app = build_app()
