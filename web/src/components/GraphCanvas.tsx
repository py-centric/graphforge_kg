import React, { useMemo, useState } from "react";
import type { GraphEdge, GraphNode, VaultGraph } from "../types";

interface GraphCanvasProps {
  graph: VaultGraph | null;
  loading: boolean;
  highlightedPath: string[];
  searchRef: React.RefObject<HTMLInputElement>;
  onJumpToQuery: (nodeId: string) => void;
}

const KIND_COLOR_FALLBACK: Record<string, string> = {
  Service: "#7C3AED",
  Database: "#2563EB",
  Policy: "#059669",
  Ledger: "#D97706",
  Crypto: "#DB2777",
  MLModel: "#0891B2",
};

export function GraphCanvas({
  graph,
  loading,
  highlightedPath,
  searchRef,
  onJumpToQuery,
}: GraphCanvasProps) {
  const [selectedKind, setSelectedKind] = useState<string>("ALL");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [layoutMode, setLayoutMode] = useState<"topology" | "layered">("topology");
  const [zoom, setZoom] = useState<number>(1);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedEdgeIdx, setSelectedEdgeIdx] = useState<number | null>(null);

  const colorMap = useMemo(() => {
    const map: Record<string, string> = { ...KIND_COLOR_FALLBACK };
    graph?.schema_classes.forEach((sc) => {
      map[sc.name] = sc.color;
    });
    return map;
  }, [graph]);

  const filteredNodes = useMemo(() => {
    if (!graph) return [];
    const term = searchTerm.trim().toLowerCase();
    return graph.nodes.filter((n) => {
      const kindMatch = selectedKind === "ALL" || n.kind === selectedKind;
      const textMatch =
        !term ||
        n.id.toLowerCase().includes(term) ||
        n.label.toLowerCase().includes(term) ||
        n.source.toLowerCase().includes(term) ||
        n.kind.toLowerCase().includes(term);
      return kindMatch && textMatch;
    });
  }, [graph, selectedKind, searchTerm]);

  const positionedNodes = useMemo(() => {
    if (layoutMode === "topology") return filteredNodes;
    const groups: Record<string, GraphNode[]> = {};
    filteredNodes.forEach((n) => {
      groups[n.kind] = groups[n.kind] || [];
      groups[n.kind].push(n);
    });
    const cols = Object.keys(groups);
    const out: GraphNode[] = [];
    cols.forEach((col, cIdx) => {
      groups[col].forEach((node, rIdx) => {
        out.push({
          ...node,
          x: 130 + cIdx * 210,
          y: 95 + rIdx * 115,
        });
      });
    });
    return out;
  }, [filteredNodes, layoutMode]);

  const nodeById = useMemo(() => {
    const map = new Map<string, GraphNode>();
    positionedNodes.forEach((n) => map.set(n.id, n));
    return map;
  }, [positionedNodes]);

  const visibleEdges = useMemo(() => {
    if (!graph) return [];
    return graph.edges.filter((e) => nodeById.has(e.source) && nodeById.has(e.target));
  }, [graph, nodeById]);

  const pathSet = useMemo(() => new Set(highlightedPath), [highlightedPath]);

  const isEdgeOnPath = (edge: GraphEdge): boolean => {
    for (let i = 0; i < highlightedPath.length - 1; i++) {
      const a = highlightedPath[i];
      const b = highlightedPath[i + 1];
      if (
        (edge.source === a && edge.target === b) ||
        (edge.source === b && edge.target === a)
      ) {
        return true;
      }
    }
    return false;
  };

  const activeNode = useMemo(() => {
    if (!graph) return null;
    if (selectedNodeId) {
      return graph.nodes.find((n) => n.id === selectedNodeId) || null;
    }
    return graph.nodes[0] || null;
  }, [graph, selectedNodeId]);

  const activeEdge = useMemo(() => {
    if (selectedEdgeIdx === null) return null;
    return visibleEdges[selectedEdgeIdx] || null;
  }, [visibleEdges, selectedEdgeIdx]);

  const neighborEdges = useMemo(() => {
    if (!graph || !activeNode) return [];
    return graph.edges.filter(
      (e) => e.source === activeNode.id || e.target === activeNode.id,
    );
  }, [graph, activeNode]);

  if (loading && !graph) {
    return (
      <section className="panel loading-panel" aria-busy="true">
        <div className="skeleton-line wide" />
        <div className="skeleton-canvas" />
        <p className="muted">Synchronizing sovereign ontology topology...</p>
      </section>
    );
  }

  if (!graph) {
    return (
      <section className="panel empty-state">
        <h2>No Active Graph Vault</h2>
        <p className="muted">Select an organization vault from the header to inspect its ontology.</p>
      </section>
    );
  }

  const kinds = ["ALL", ...graph.schema_classes.map((sc) => sc.name)];

  return (
    <div className="explorer-grid">
      <section className="panel canvas-panel" aria-label="Knowledge Graph Topology Canvas">
        <div className="toolbar-row">
          <div className="toolbar-group">
            <input
              ref={searchRef}
              type="search"
              className="input search-input"
              placeholder="Filter entities, sources, classes ( / )"
              aria-label="Filter knowledge graph entities"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="segmented" role="group" aria-label="Canvas Layout Mode">
              <button
                type="button"
                className={layoutMode === "topology" ? "seg-btn active" : "seg-btn"}
                onClick={() => setLayoutMode("topology")}
              >
                Topology
              </button>
              <button
                type="button"
                className={layoutMode === "layered" ? "seg-btn active" : "seg-btn"}
                onClick={() => setLayoutMode("layered")}
              >
                Ontology Columns
              </button>
            </div>
          </div>

          <div className="toolbar-group">
            <button
              type="button"
              className="btn btn-sm"
              aria-label="Zoom out"
              onClick={() => setZoom((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))))}
            >
              -
            </button>
            <span className="tabular zoom-readout">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              className="btn btn-sm"
              aria-label="Zoom in"
              onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
            >
              +
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setZoom(1);
                setSelectedKind("ALL");
                setSearchTerm("");
              }}
            >
              Reset
            </button>
          </div>
        </div>

        <div className="chip-row" role="group" aria-label="Filter by Ontology Class">
          {kinds.map((kind) => (
            <button
              key={kind}
              type="button"
              className={selectedKind === kind ? "chip active" : "chip"}
              onClick={() => setSelectedKind(kind)}
            >
              {kind !== "ALL" && (
                <span
                  className="dot"
                  style={{ backgroundColor: colorMap[kind] || "#7C3AED" }}
                  aria-hidden="true"
                />
              )}
              {kind}
            </button>
          ))}
        </div>

        {positionedNodes.length === 0 ? (
          <div className="empty-state canvas-empty">
            <h3>No Entities Match Current Filter</h3>
            <p className="muted">
              No nodes matched "{searchTerm}" in class "{selectedKind}". Clear filters to restore the full vault topology.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setSearchTerm("");
                setSelectedKind("ALL");
              }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="svg-stage">
            <svg
              viewBox="0 0 1040 470"
              className="kg-svg"
              role="img"
              aria-label={`Interactive knowledge graph for ${graph.name}`}
              style={{ transform: `scale(${zoom})`, transformOrigin: "top left" }}
            >
              <defs>
                <marker
                  id="arrow-default"
                  viewBox="0 0 10 10"
                  refX="22"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
                </marker>
                <marker
                  id="arrow-accent"
                  viewBox="0 0 10 10"
                  refX="22"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>

              {visibleEdges.map((edge, idx) => {
                const s = nodeById.get(edge.source);
                const t = nodeById.get(edge.target);
                if (!s || !t) return null;
                const onPath = isEdgeOnPath(edge);
                const isSelected = selectedEdgeIdx === idx;
                const midX = (s.x + t.x) / 2;
                const midY = (s.y + t.y) / 2;
                return (
                  <g
                    key={`${edge.source}-${edge.target}-${edge.relation}-${idx}`}
                    className="kg-edge-group"
                    onClick={() => setSelectedEdgeIdx(idx)}
                  >
                    <line
                      x1={s.x}
                      y1={s.y}
                      x2={t.x}
                      y2={t.y}
                      stroke={onPath || isSelected ? "var(--accent)" : "var(--border-strong)"}
                      strokeWidth={onPath || isSelected ? 2.6 : 1.4}
                      strokeDasharray={onPath ? "6 4" : undefined}
                      markerEnd={onPath || isSelected ? "url(#arrow-accent)" : "url(#arrow-default)"}
                    />
                    <rect
                      x={midX - 48}
                      y={midY - 10}
                      width={96}
                      height={18}
                      rx={4}
                      fill="var(--surface)"
                      stroke={onPath || isSelected ? "var(--accent)" : "var(--border)"}
                      strokeWidth={1}
                    />
                    <text
                      x={midX}
                      y={midY + 3}
                      textAnchor="middle"
                      className="edge-label"
                    >
                      {edge.relation}
                    </text>
                  </g>
                );
              })}

              {positionedNodes.map((node) => {
                const isSelected = activeNode?.id === node.id;
                const isPath = pathSet.has(node.id);
                const nodeColor = colorMap[node.kind] || "#7C3AED";
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    className="kg-node-group"
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect entity ${node.label} (${node.kind})`}
                    onClick={() => {
                      setSelectedNodeId(node.id);
                      setSelectedEdgeIdx(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedNodeId(node.id);
                        setSelectedEdgeIdx(null);
                      }
                    }}
                  >
                    {(isSelected || isPath) && (
                      <circle
                        r={28}
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth={2}
                        strokeOpacity={0.85}
                      />
                    )}
                    <circle
                      r={20}
                      fill="var(--surface-elevated)"
                      stroke={nodeColor}
                      strokeWidth={isSelected ? 3 : 2}
                    />
                    <circle r={6} fill={nodeColor} />
                    <text y={36} textAnchor="middle" className="node-title">
                      {node.label}
                    </text>
                    <text y={50} textAnchor="middle" className="node-subtitle">
                      {node.kind}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        )}

        <div className="canvas-footer">
          <div className="hub-strip">
            <span className="label-sm">Top Centrality Hubs:</span>
            {graph.top_hubs.slice(0, 4).map((hub) => (
              <button
                key={hub.id}
                type="button"
                className="hub-pill tabular"
                onClick={() => setSelectedNodeId(hub.id)}
              >
                {hub.label} ({hub.centrality.toFixed(2)})
              </button>
            ))}
          </div>
          {highlightedPath.length > 0 && (
            <div className="path-banner">
              <span className="label-sm">Active Lineage:</span>
              <code>{highlightedPath.join(" -> ")}</code>
            </div>
          )}
        </div>
      </section>

      <aside className="panel inspector-panel" aria-label="Entity and Relationship Inspector">
        {activeEdge ? (
          <div className="inspector-content">
            <div className="inspector-header">
              <span className="badge">RELATIONSHIP</span>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setSelectedEdgeIdx(null)}
              >
                Back to Entity
              </button>
            </div>
            <h3>{activeEdge.relation}</h3>
            <dl className="kv-list">
              <dt>Source Entity</dt>
              <dd><code>{activeEdge.source}</code></dd>
              <dt>Target Entity</dt>
              <dd><code>{activeEdge.target}</code></dd>
              <dt>Confidence Weight</dt>
              <dd className="tabular">{(activeEdge.weight * 100).toFixed(1)}%</dd>
            </dl>
          </div>
        ) : activeNode ? (
          <div className="inspector-content">
            <div className="inspector-header">
              <span
                className="badge"
                style={{
                  borderColor: colorMap[activeNode.kind] || "var(--accent)",
                  color: colorMap[activeNode.kind] || "var(--accent)",
                }}
              >
                {activeNode.kind}
              </span>
              <span className="tabular muted">{activeNode.tokens} tokens</span>
            </div>
            <h3 className="inspector-title">{activeNode.label}</h3>
            <p className="mono-path">{activeNode.source}</p>

            <div className="inspector-section">
              <h4>Ontology Properties</h4>
              <dl className="kv-list">
                <dt>Entity ID</dt>
                <dd><code>{activeNode.id}</code></dd>
                {Object.entries(activeNode.properties).map(([k, v]) => (
                  <React.Fragment key={k}>
                    <dt>{k}</dt>
                    <dd className="tabular">{String(v)}</dd>
                  </React.Fragment>
                ))}
              </dl>
            </div>

            <div className="inspector-section">
              <h4>Connected Relationships ({neighborEdges.length})</h4>
              <ul className="rel-list">
                {neighborEdges.map((edge, i) => {
                  const outbound = edge.source === activeNode.id;
                  const peer = outbound ? edge.target : edge.source;
                  return (
                    <li key={`${edge.source}-${edge.target}-${i}`}>
                      <button
                        type="button"
                        className="rel-item"
                        onClick={() => setSelectedNodeId(peer)}
                      >
                        <span className="rel-dir">{outbound ? "OUT" : "IN"}</span>
                        <span className="rel-name">{edge.relation}</span>
                        <code className="rel-peer">{peer}</code>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <button
              type="button"
              className="btn btn-primary full-width"
              onClick={() => onJumpToQuery(activeNode.id)}
            >
              Trace Lineage in GraphRAG Workbench
            </button>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
