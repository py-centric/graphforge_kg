"""FastMCP tool surface for GraphForge KG."""

from __future__ import annotations

from typing import Any

from graphforge_kg.domain.engine import evaluate_payload


def mcp_evaluate(payload: dict[str, Any]) -> dict[str, Any]:
    """MCP-compatible deterministic tool entrypoint."""
    return evaluate_payload(payload)
