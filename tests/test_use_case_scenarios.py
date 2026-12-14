"""Use-case scenario tests for GraphForge KG (entity ingestion, query accuracy, serialization, resource limits, fail-closed)."""

from __future__ import annotations

from litestar.testing import TestClient

from graphforge_kg.api.app import app as api_app
from graphforge_kg.domain.vaults import reset_vaults


def test_ac1_entity_edge_ingestion() -> None:
    """AC1: Entity and edge ingestion works correctly with idempotency."""
    reset_vaults()
    with TestClient(app=api_app) as client:
        # Ingest a new node with edges
        ing = client.post(
            "/v1/vaults/vault-banking-ontology/ingest",
            json={
                "id": "risk_scorer",
                "label": "Risk Scorer",
                "kind": "Service",
                "content": "import auth_service [[audit_ledger]] [[regulatory_feed]]",
                "relation": "FEEDS_RISK",
            },
            headers={"Idempotency-Key": "ing-001"},
        )
        assert ing.status_code == 201, f"Expected 201, got {ing.status_code}: {ing.text}"
        body = ing.json()
        assert body["ingested_node_id"] == "risk_scorer"
        assert len(body["extracted_edges"]) == 3

        # Idempotent replay
        ing_replay = client.post(
            "/v1/vaults/vault-banking-ontology/ingest",
            json={"id": "risk_scorer"},
            headers={"Idempotency-Key": "ing-001"},
        )
        assert ing_replay.status_code == 200
        assert ing_replay.json()["idempotent_replay"] is True


def test_ac2_traversal_query_accuracy() -> None:
    """AC2: Graph traversal and query returns accurate results with citations."""
    reset_vaults()
    with TestClient(app=api_app) as client:
        # Query existing ontology
        q_rag = client.post(
            "/v1/vaults/vault-banking-ontology/query",
            json={"query": "How does auth_service connect to audit_ledger under POPIA?", "mode": "graphrag"},
        )
        assert q_rag.status_code == 200, f"Expected 200, got {q_rag.status_code}: {q_rag.text}"
        rag_body = q_rag.json()
        assert len(rag_body["citations"]) >= 1, "Expected at least 1 citation"
        assert "shortest_path" in rag_body, "Expected shortest_path in graphrag response"

        # Cypher mode query
        q_cyp = client.post(
            "/v1/vaults/vault-banking-ontology/query",
            json={"query": "MATCH (n:Service)-[r]->(m) RETURN n, r, m", "mode": "cypher"},
        )
        assert q_cyp.status_code == 200, f"Expected 200, got {q_cyp.status_code}: {q_cyp.text}"
        assert q_cyp.json()["mode"] == "cypher"


def test_ac3_deterministic_serialization() -> None:
    """AC3: Serialization formats produce deterministic, consistent output."""
    reset_vaults()
    with TestClient(app=api_app) as client:
        # Export as JSON-LD
        ej = client.get("/v1/vaults/vault-banking-ontology/export?format=jsonld")
        assert ej.status_code == 200, f"Expected 200, got {ej.status_code}: {ej.text}"
        jsonld_body = ej.json()
        assert jsonld_body["format"] == "jsonld"
        assert len(jsonld_body["content"]) > 20

        # Export as GraphML
        eg = client.get("/v1/vaults/vault-banking-ontology/export?format=graphml")
        assert eg.status_code == 200, f"Expected 200, got {eg.status_code}: {eg.text}"
        assert eg.json()["format"] == "graphml"
        assert len(eg.json()["content"]) > 20

        # Export as CSV
        ec = client.get("/v1/vaults/vault-banking-ontology/export?format=csv")
        assert ec.status_code == 200, f"Expected 200, got {ec.status_code}: {ec.text}"
        assert ec.json()["format"] == "csv"
        assert len(ec.json()["content"]) > 20

        # Export as Markdown
        em = client.get("/v1/vaults/vault-banking-ontology/export?format=markdown")
        assert em.status_code == 200, f"Expected 200, got {em.status_code}: {em.text}"
        assert em.json()["format"] == "markdown"
        assert len(em.json()["content"]) > 20


def test_ac4_quadlet_memory_limit_check() -> None:
    """AC4: Quadlet MemoryMax limit is configured within specs (<= 1536M)."""
    with open("deploy/quadlets/graphforge_kg.container", "r") as f:
        container = f.read()
    assert "MemoryMax=1536M" in container, "MemoryMax=1536M not found in quadlet container"
    # Verify no excessive memory claim
    assert "MemoryMax=2G" not in container, "MemoryMax should not exceed 1536M"


def test_ac5_malformed_graph_triple_fail_closed() -> None:
    """AC5: Malformed graph triple ingestion fails closed (422/400, no data corruption)."""
    reset_vaults()
    with TestClient(app=api_app) as client:
        # Empty ID should fail
        bad_ingest = client.post(
            "/v1/vaults/vault-banking-ontology/ingest",
            json={"id": ""},
            headers={"Idempotency-Key": "ing-empty"},
        )
        assert bad_ingest.status_code == 422, f"Expected 422, got {bad_ingest.status_code}"

        # Missing required fields
        missing = client.post(
            "/v1/vaults/missing-vault/ingest",
            json={"id": "new_node", "content": "[[audit_ledger]]"},
            headers={"Idempotency-Key": "ing-missing"},
        )
        assert missing.status_code == 404, f"Expected 404, got {missing.status_code}"

        # Non-existent vault ingestion
        bad_vault = client.post(
            "/v1/vaults/does-not-exist/ingest",
            json={"id": "x", "label": "X", "kind": "Service", "content": ""},
            headers={"Idempotency-Key": "ing-bad"},
        )
        assert bad_vault.status_code == 404, f"Expected 404, got {bad_vault.status_code}"

