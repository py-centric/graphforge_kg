"""Unit, ASGI API, CLI, and MCP tests for GraphForge KG."""

from __future__ import annotations

import json

from litestar.testing import TestClient
from typer.testing import CliRunner

from graphforge_kg.api.app import app as api_app
from graphforge_kg.cli.main import app as cli_app
from graphforge_kg.domain.engine import evaluate_payload
from graphforge_kg.mcp.server import mcp_evaluate


def test_domain_evaluate_default() -> None:
    res = evaluate_payload({})
    assert res["engine"] == "graphforge_kg"
    assert res["status"] == "ok"


def test_api_health_and_probes() -> None:
    with TestClient(app=api_app) as client:
        assert client.get("/health").json()["status"] == "ok"
        assert client.get("/health/liveness").json()["status"] == "alive"
        assert client.get("/health/readiness").json()["status"] == "ready"
        assert "graphforge_kg_up 1" in client.get("/metrics").text


def test_api_pricing_integer_zar_cents() -> None:
    with TestClient(app=api_app) as client:
        body = client.get("/v1/pricing").json()
        assert isinstance(body["standard_monthly_zar_cents"], int)
        assert body["standard_monthly_zar_cents"] == 549000


def test_api_evaluate_endpoint() -> None:
    with TestClient(app=api_app) as client:
        resp = client.post("/v1/evaluate", json={})
        assert resp.status_code == 201
        assert resp.json()["status"] == "ok"


def test_cli_json_stdout_invariant() -> None:
    runner = CliRunner()
    for cmd in (["doctor"], ["pricing"], ["evaluate"]):
        res = runner.invoke(cli_app, cmd)
        assert res.exit_code == 0
        parsed = json.loads(res.stdout)
        assert isinstance(parsed, dict)


def test_mcp_surface() -> None:
    res = mcp_evaluate({})
    assert res["status"] == "ok"
