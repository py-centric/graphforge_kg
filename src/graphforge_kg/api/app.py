"""Litestar ASGI API for GraphForge KG."""

from __future__ import annotations

from typing import Any

from litestar import Litestar, get, post

from graphforge_kg.domain.engine import evaluate_payload

STANDARD_PRICE_ZAR_CENTS = 549000
STANDARD_PRICE_USD = 299


@get("/health")
async def health() -> dict[str, Any]:
    return {"status": "ok", "service": "graphforge_kg", "version": "0.1.0"}


@get("/health/liveness")
async def liveness() -> dict[str, str]:
    return {"status": "alive"}


@get("/health/readiness")
async def readiness() -> dict[str, str]:
    return {"status": "ready"}


@get("/metrics")
async def metrics() -> str:
    return f"graphforge_kg_up 1\ngraphforge_kg_price_zar_cents {STANDARD_PRICE_ZAR_CENTS}\n"


@get("/v1/pricing")
async def pricing() -> dict[str, Any]:
    return {
        "service": "graphforge_kg",
        "currency": "ZAR",
        "standard_monthly_zar_cents": STANDARD_PRICE_ZAR_CENTS,
        "standard_monthly_usd": STANDARD_PRICE_USD,
        "sovereign_budget_compliant": True,
    }


@post("/v1/evaluate")
async def evaluate(data: dict[str, Any]) -> dict[str, Any]:
    return evaluate_payload(data)


app = Litestar(route_handlers=[health, liveness, readiness, metrics, pricing, evaluate])
