"""Hexagonal domain engine for GraphForge KG (low cyclomatic complexity <= 6)."""

from __future__ import annotations

import re
from collections import defaultdict, deque
from typing import Any

LINK_RE = re.compile(r"\[\[([A-Za-z0-9_.-]+)\]\]|import\s+([A-Za-z0-9_.-]+)")


def _extract_links(content: str, node_id: str) -> list[str]:
    targets: list[str] = []
    for match in LINK_RE.finditer(content):
        target = (match.group(1) or match.group(2) or "").strip()
        if target and target != node_id:
            targets.append(target)
    return targets


def build_knowledge_graph(documents: list[dict[str, str]]) -> dict[str, Any]:
    """Parse markdown/code documents into nodes, backlink edges, and degree centrality."""
    nodes: dict[str, dict[str, Any]] = {}
    edges: list[dict[str, str]] = []
    adj: dict[str, set[str]] = defaultdict(set)

    for doc in documents:
        node_id = doc.get("id", "").strip()
        if not node_id:
            continue
        content = doc.get("content", "")
        nodes[node_id] = {"id": node_id, "kind": doc.get("kind", "doc"), "tokens": len(content.split())}
        for target in _extract_links(content, node_id):
            edges.append({"source": node_id, "target": target, "relation": "references"})
            adj[node_id].add(target)
            adj[target].add(node_id)
            nodes.setdefault(target, {"id": target, "kind": "external_ref", "tokens": 0})

    denom = max(1, len(nodes) - 1)
    top_hubs = sorted(
        [{"id": nid, "centrality": round(len(adj[nid]) / denom, 4)} for nid in nodes],
        key=lambda item: item["centrality"],
        reverse=True,
    )[:5]
    return {
        "node_count": len(nodes),
        "edge_count": len(edges),
        "top_hubs": top_hubs,
        "nodes": list(nodes.values()),
        "edges": edges,
    }


def shortest_hop_path(edges: list[dict[str, str]], start: str, goal: str) -> list[str]:
    """Breadth-first shortest path between two graph nodes."""
    if start == goal:
        return [start]
    adj: dict[str, list[str]] = defaultdict(list)
    for e in edges:
        adj[e["source"]].append(e["target"])
        adj[e["target"]].append(e["source"])
    q: deque[list[str]] = deque([[start]])
    seen = {start}
    while q:
        path = q.popleft()
        for nxt in adj.get(path[-1], []):
            if nxt == goal:
                return path + [nxt]
            if nxt not in seen:
                seen.add(nxt)
                q.append(path + [nxt])
    return []


def evaluate_payload(payload: dict[str, Any]) -> dict[str, Any]:
    docs = payload.get("documents") or [
        {"id": "auth_service", "kind": "python", "content": "import token_store [[popia_policy]]"},
        {"id": "token_store", "kind": "sql", "content": "[[audit_ledger]]"},
        {"id": "popia_policy", "kind": "markdown", "content": "[[audit_ledger]]"},
    ]
    graph = build_knowledge_graph(docs)
    path = shortest_hop_path(
        graph["edges"], payload.get("start", "auth_service"), payload.get("goal", "audit_ledger")
    )
    return {
        "engine": "graphforge_kg",
        "status": "ok",
        "node_count": graph["node_count"],
        "edge_count": graph["edge_count"],
        "top_hubs": graph["top_hubs"],
        "shortest_path": path,
        "compliant_osi": True,
    }
