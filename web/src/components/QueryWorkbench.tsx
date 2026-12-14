import React, { useState } from "react";
import { ApiProblemError, runEngineEvaluate, runGraphQuery } from "../api";
import type { ProblemDetails, QueryResult } from "../types";

interface QueryWorkbenchProps {
  vaultId: string;
  vaultName: string;
  initialQuery: string;
  onPathDiscovered: (path: string[]) => void;
}

const PRESET_QUERIES: { label: string; mode: "graphrag" | "cypher"; text: string }[] = [
  {
    label: "POPIA S19 Lineage",
    mode: "graphrag",
    text: "Trace how auth_service and token_store satisfy popia_policy through audit_ledger.",
  },
  {
    label: "KMS Encryption Mesh",
    mode: "graphrag",
    text: "Which services depend on vault_kms for Fernet encryption and blind indexing?",
  },
  {
    label: "Cypher Service Traversal",
    mode: "cypher",
    text: "MATCH (s:Service)-[r]->(t) RETURN s.id, type(r), t.id ORDER BY r.weight DESC",
  },
  {
    label: "Fraud GNN Provenance",
    mode: "graphrag",
    text: "How does audit_ledger stream verified events into fraud_detector?",
  },
];

export function QueryWorkbench({
  vaultId,
  vaultName,
  initialQuery,
  onPathDiscovered,
}: QueryWorkbenchProps) {
  const [mode, setMode] = useState<"graphrag" | "cypher">("graphrag");
  const [queryText, setQueryText] = useState<string>(
    initialQuery || PRESET_QUERIES[0].text,
  );
  const [running, setRunning] = useState<boolean>(false);
  const [result, setResult] = useState<QueryResult | null>(null);
  const [problem, setProblem] = useState<ProblemDetails | null>(null);
  const [evalReceipt, setEvalReceipt] = useState<string>("");
  const [idemKey, setIdemKey] = useState<string>(`gf-eval-${Date.now()}`);

  const executeQuery = async () => {
    setRunning(true);
    setProblem(null);
    try {
      const res = await runGraphQuery(vaultId, queryText, mode);
      setResult(res);
      onPathDiscovered(res.shortest_path);
    } catch (err) {
      if (err instanceof ApiProblemError) {
        setProblem(err.problem);
      } else {
        setProblem({
          title: "Query Execution Error",
          status: 500,
          detail: err instanceof Error ? err.message : "Unable to reach GraphForge API.",
        });
      }
    } finally {
      setRunning(false);
    }
  };

  const executeIdempotentEval = async (omitKey = false) => {
    setProblem(null);
    try {
      const data = await runEngineEvaluate(omitKey ? "" : idemKey);
      setEvalReceipt(JSON.stringify(data, null, 2));
    } catch (err) {
      if (err instanceof ApiProblemError) {
        setProblem(err.problem);
        setEvalReceipt(JSON.stringify(err.problem, null, 2));
      }
    }
  };

  return (
    <div className="workbench-grid">
      <section className="panel" aria-label="Cypher and Hybrid GraphRAG Query Editor">
        <div className="panel-header-row">
          <div>
            <h2>Cypher &amp; Hybrid GraphRAG Workbench</h2>
            <p className="muted">Active Vault: {vaultName}</p>
          </div>
          <div className="segmented" role="group" aria-label="Query Mode">
            <button
              type="button"
              className={mode === "graphrag" ? "seg-btn active" : "seg-btn"}
              onClick={() => setMode("graphrag")}
            >
              Hybrid GraphRAG
            </button>
            <button
              type="button"
              className={mode === "cypher" ? "seg-btn active" : "seg-btn"}
              onClick={() => setMode("cypher")}
            >
              Cypher Traversal
            </button>
          </div>
        </div>

        <div className="chip-row">
          {PRESET_QUERIES.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className="chip"
              onClick={() => {
                setMode(preset.mode);
                setQueryText(preset.text);
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <label htmlFor="graph-query-input" className="field-label">
          {mode === "cypher" ? "Cypher Pattern Query" : "Natural-Language Hybrid GraphRAG Prompt"}
        </label>
        <textarea
          id="graph-query-input"
          className="code-textarea"
          rows={4}
          value={queryText}
          onChange={(e) => setQueryText(e.target.value)}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
              e.preventDefault();
              void executeQuery();
            }
          }}
        />

        <div className="action-row">
          <button
            type="button"
            className="btn btn-primary"
            disabled={running}
            onClick={() => void executeQuery()}
          >
            {running ? "Executing Query..." : "Run Query (Ctrl+Enter)"}
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setQueryText("");
              setResult(null);
              setProblem(null);
            }}
          >
            Clear
          </button>
        </div>

        {problem && (
          <div className="alert-error" role="alert">
            <strong>RFC 7807 Problem ({problem.status}): {problem.title}</strong>
            <p>{problem.detail}</p>
          </div>
        )}

        <div className="divider" />

        <div className="idem-box">
          <div className="panel-header-row">
            <div>
              <h3>Deterministic Engine Evaluation (GL-01 Idempotency-Key)</h3>
              <p className="muted">Verify replay-safe POST /v1/evaluate execution and RFC 7807 guardrails.</p>
            </div>
          </div>
          <div className="inline-form">
            <input
              type="text"
              className="input"
              aria-label="Idempotency-Key header value"
              value={idemKey}
              onChange={(e) => setIdemKey(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => void executeIdempotentEval(false)}
            >
              Evaluate (/v1/evaluate)
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => setIdemKey(`gf-eval-${Date.now()}`)}
            >
              Rotate Key
            </button>
          </div>
          {evalReceipt && <pre className="code-block">{evalReceipt}</pre>}
        </div>
      </section>

      <section className="panel" aria-label="Grounded Answer and Provenance Citations">
        <div className="panel-header-row">
          <h2>Synthesis &amp; Provenance Citations</h2>
          {result && (
            <span className="badge tabular">{result.latency_ms.toFixed(1)} ms</span>
          )}
        </div>

        {!result ? (
          <div className="empty-state">
            <h3>Awaiting Query Execution</h3>
            <p className="muted">
              Run a Hybrid GraphRAG or Cypher query to inspect grounded entity synthesis, shortest-hop lineage, and SHA-256 provenance citations.
            </p>
          </div>
        ) : (
          <div className="results-stack">
            <div className="synthesis-card">
              <span className="label-sm">Grounded Answer ({result.mode.toUpperCase()})</span>
              <p className="synthesis-text">{result.summary}</p>
              <div className="meta-metrics tabular">
                <span>Matched Entities: <strong>{result.matched_node_ids.length}</strong></span>
                <span>Traversed Edges: <strong>{result.matched_edge_count}</strong></span>
              </div>
              {result.shortest_path.length > 0 && (
                <div className="lineage-bar">
                  <span className="label-sm">Shortest Hop Path:</span>
                  <code>{result.shortest_path.join(" -> ")}</code>
                </div>
              )}
            </div>

            <h3>Verified Provenance Citations ({result.citations.length})</h3>
            <div className="citation-list">
              {result.citations.map((cit) => (
                <article key={cit.chunk_hash} className="citation-card">
                  <div className="citation-top">
                    <div>
                      <strong>{cit.label}</strong>
                      <span className="badge badge-inline">{cit.kind}</span>
                    </div>
                    <span className="tabular confidence-pill">
                      {(cit.confidence * 100).toFixed(1)}% confidence
                    </span>
                  </div>
                  <p className="citation-excerpt">{cit.excerpt}</p>
                  <div className="citation-footer mono-path">
                    <span>{cit.source}</span>
                    <span>{cit.chunk_hash}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
