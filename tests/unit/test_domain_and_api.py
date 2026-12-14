"""GL-07 C0/C1 >=90% Unit, ASGI API, Idempotency-Key RFC 7807, POPIA, Vault, CLI, and MCP tests."""

from __future__ import annotations

import json
import time

from litestar.testing import TestClient
from typer.testing import CliRunner

from graphforge_kg.api.app import IDEMPOTENCY_CACHE
from graphforge_kg.api.app import app as api_app
from graphforge_kg.cli.main import app as cli_app
from graphforge_kg.domain.engine import evaluate_payload
from graphforge_kg.domain.vaults import reset_vaults
from graphforge_kg.mcp.server import mcp_evaluate
from graphforge_kg.security.vault import blind_index, sign_asset_url, verify_asset_token


def test_domain_evaluate_default() -> None:
    res = evaluate_payload({})
    assert res["engine"] == "graphforge_kg"
    assert res["status"] == "ok"


def test_api_health_and_probes() -> None:
    with TestClient(app=api_app) as client:
        assert client.get("/health").json()["status"] == "ok"
        assert client.get("/health/liveness").json()["status"] == "alive"
        assert client.get("/health/readiness").json()["status"] == "ready"
        assert client.get("/health/dependencies").json()["status"] == "ok"
        assert client.get("/health/providers").json()["status"] == "ok"
        assert "graphforge_kg_up 1" in client.get("/metrics").text


def test_api_pricing_and_popia_erasure() -> None:
    with TestClient(app=api_app) as client:
        body = client.get("/v1/pricing").json()
        assert isinstance(body["standard_monthly_zar_cents"], int)
        assert body["standard_monthly_zar_cents"] == 549000
        ret = client.get("/v1/popia/retention").json()
        assert ret["zero_raw_identifiers"] is True
        rev = client.delete("/identity/revoke?subject_id=user@example.co.za").json()
        assert rev["status"] == "revoked"
        assert rev["within_500ms_sla"] is True


def test_api_evaluate_idempotency_rfc7807() -> None:
    IDEMPOTENCY_CACHE.clear()
    with TestClient(app=api_app) as client:
        bad = client.post("/v1/evaluate", json={})
        assert bad.status_code == 400
        assert bad.headers["content-type"].startswith("application/problem+json")

        headers = {"Idempotency-Key": "test-idem-001"}
        first = client.post("/v1/evaluate", json={}, headers=headers)
        assert first.status_code == 201
        assert first.json()["idempotent_replay"] is False

        replay = client.post("/v1/evaluate", json={}, headers=headers)
        assert replay.status_code == 200
        assert replay.json()["idempotent_replay"] is True


def test_api_vaults_graph_ingest_query_and_export() -> None:
    reset_vaults()
    IDEMPOTENCY_CACHE.clear()
    with TestClient(app=api_app) as client:
        vaults_res = client.get("/v1/vaults")
        assert vaults_res.status_code == 200
        assert vaults_res.json()["count"] >= 3

        graph_res = client.get("/v1/vaults/vault-banking-ontology/graph")
        assert graph_res.status_code == 200
        graph = graph_res.json()
        assert graph["node_count"] >= 8
        assert len(graph["top_hubs"]) >= 3

        missing = client.get("/v1/vaults/does-not-exist/graph")
        assert missing.status_code == 404
        assert missing.headers["content-type"].startswith("application/problem+json")

        bad_ingest = client.post("/v1/vaults/vault-banking-ontology/ingest", json={"id": "x"})
        assert bad_ingest.status_code == 400

        empty_id = client.post(
            "/v1/vaults/vault-banking-ontology/ingest",
            json={"id": ""},
            headers={"Idempotency-Key": "ing-empty"},
        )
        assert empty_id.status_code == 422

        missing_ingest = client.post(
            "/v1/vaults/missing-vault/ingest",
            json={"id": "new_node", "content": "[[audit_ledger]]"},
            headers={"Idempotency-Key": "ing-missing"},
        )
        assert missing_ingest.status_code == 404

        ing_headers = {"Idempotency-Key": "ing-001"}
        ing = client.post(
            "/v1/vaults/vault-banking-ontology/ingest",
            json={
                "id": "risk_scorer",
                "label": "Risk Scorer",
                "kind": "Service",
                "content": "import auth_service [[audit_ledger]] [[regulatory_feed]]",
                "relation": "FEEDS_RISK",
            },
            headers=ing_headers,
        )
        assert ing.status_code == 201
        assert ing.json()["ingested_node_id"] == "risk_scorer"
        assert len(ing.json()["extracted_edges"]) == 3

        ing_replay = client.post(
            "/v1/vaults/vault-banking-ontology/ingest",
            json={"id": "risk_scorer"},
            headers=ing_headers,
        )
        assert ing_replay.status_code == 200
        assert ing_replay.json()["idempotent_replay"] is True

        q_empty = client.post("/v1/vaults/vault-banking-ontology/query", json={"query": ""})
        assert q_empty.status_code == 422

        q_missing = client.post("/v1/vaults/missing-vault/query", json={"query": "auth"})
        assert q_missing.status_code == 404

        q_rag = client.post(
            "/v1/vaults/vault-banking-ontology/query",
            json={"query": "How does auth_service connect to audit_ledger under POPIA?", "mode": "graphrag"},
        )
        assert q_rag.status_code == 200
        rag_body = q_rag.json()
        assert len(rag_body["citations"]) >= 1
        assert "shortest_path" in rag_body

        q_cyp = client.post(
            "/v1/vaults/vault-banking-ontology/query",
            json={"query": "MATCH (n:Service)-[r]->(m) RETURN n, r, m", "mode": "cypher"},
        )
        assert q_cyp.status_code == 200
        assert q_cyp.json()["mode"] == "cypher"

        for fmt in ("jsonld", "graphml", "csv", "markdown"):
            exp_res = client.get(f"/v1/vaults/vault-banking-ontology/export?format={fmt}")
            assert exp_res.status_code == 200
            assert exp_res.json()["format"] == fmt
            assert len(exp_res.json()["content"]) > 20

        exp_missing = client.get("/v1/vaults/missing-vault/export?format=csv")
        assert exp_missing.status_code == 404


def test_security_vault_hmac_and_blind_index() -> None:
    idx1 = blind_index("Test@Example.co.za", "salt-1")
    idx2 = blind_index("test@example.co.za", "salt-1")
    assert idx1 == idx2 and len(idx1) == 64

    exp = int(time.time()) + 300
    signed = sign_asset_url("/assets/hero.glb", "top-secret", exp)
    token = signed.split("token=")[1]
    assert verify_asset_token("/assets/hero.glb", token, exp, "top-secret") is True
    assert verify_asset_token("/assets/hero.glb", "tampered", exp, "top-secret") is False
    assert verify_asset_token("/assets/hero.glb", token, exp - 600, "top-secret", now_epoch=exp) is False


def test_cli_json_stdout_invariant() -> None:
    runner = CliRunner()
    for cmd in (["doctor"], ["pricing"], ["evaluate"]):
        res = runner.invoke(cli_app, cmd)
        assert res.exit_code == 0
        assert isinstance(json.loads(res.stdout), dict)


def test_mcp_surface() -> None:
    assert mcp_evaluate({})["status"] == "ok"
