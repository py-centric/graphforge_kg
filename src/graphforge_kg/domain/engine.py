"""Hexagonal domain engine for GraphForge KG: codebase, SQL, and Markdown knowledge graph."""

from __future__ import annotations

from collections import defaultdict, deque
import re
from typing import Any


def build_knowledge_graph(documents: list[dict[str, str]]) -> dict[str, Any]:
    """Parse markdown/code documents into nodes, backlink edges, degree centrality, and shortest path."""
    nodes: dict[str, dict[str, Any]] = {}
    edges: list[dict[str, str]] = []
    adj: dict[str, set[str]] = defaultdict(set)
    link_re = re.compile(r"\[\[([A-Za-z0-9_.-]+)\]\]|import\s+([A-Za-z0-9_.-]+)")

    for doc in documents:
        node_id = doc.get("id", "").strip()
        if not node_id:
            continue
        content = doc.get("content", "")
        kind = doc.get("kind", "doc")
        nodes[node_id] = {"id": node_id, "kind": kind, "tokens": len(content.split())}
        for match in link_re.finditer(content):
            target = (match.group(1) or match.group(2) or "").strip()
            if target and target != node_id:
                edges.append({"source": node_id, "target": target, "relation": "references"})
                adj[node_id].add(target)
                adj[target].add(node_id)
                if target not in nodes:
                    nodes[target] = {"id": target, "kind": "external_ref", "tokens": 0}

    centrality = {
        nid: round(len(adj[nid]) / max(1, len(nodes) - 1), 4)
        for nid in nodes
    }
    top_hubs = sorted(centrality.items(), key=lambda kv: kv[1], reverse=True)[:5]
    return {
        "node_count": len(nodes),
        "edge_count": len(edges),
        "top_hubs": [{"id": k, "centrality": v} for k, v in top_hubs],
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
        cur = path[-1]
        for nxt in adj.get(cur, []):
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
    path = shortest_hop_path(graph["edges"], payload.get("start", "auth_service"), payload.get("goal", "audit_ledger"))
    return {
        "engine": "graphforge_kg",
        "status": "ok",
        "node_count": graph["node_count"],
        "edge_count": graph["edge_count"],
        "top_hubs": graph["top_hubs"],
        "shortest_path": path,
        "compliant_osi": True,
    }
