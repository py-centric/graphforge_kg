import React, { useState } from "react";
import { ApiProblemError, ingestVaultDocument } from "../api";
import type { IngestReceipt, ProblemDetails, RbacRole, VaultGraph } from "../types";

interface IngestionManagerProps {
  graph: VaultGraph | null;
  rbacRole: RbacRole;
  onGraphUpdated: () => Promise<void>;
}

export function IngestionManager({
  graph,
  rbacRole,
  onGraphUpdated,
}: IngestionManagerProps) {
  const [docId, setDocId] = useState("sanctions_screener");
  const [label, setLabel] = useState("Sanctions Screener");
  const [kind, setKind] = useState("Service");
  const [relation, setRelation] = useState("VALIDATES_AGAINST");
  const [source, setSource] = useState("src/compliance/sanctions_check.py");
  const [content, setContent] = useState(
    "import kyc_engine\n# Cross-reference [[audit_ledger]] and [[popia_policy]] before ZAR settlement.",
  );
  const [idemKey, setIdemKey] = useState(`ingest-${Date.now()}`);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<IngestReceipt | null>(null);
  const [problem, setProblem] = useState<ProblemDetails | null>(null);

  const isReadOnly = rbacRole === "Compliance Auditor (Read-Only)";

  const handleIngest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!graph || isReadOnly) return;
    setSubmitting(true);
    setProblem(null);
    try {
      const res = await ingestVaultDocument(
        graph.id,
        { id: docId, label, kind, relation, source, content },
        idemKey,
      );
      setReceipt(res);
      setIdemKey(`ingest-${Date.now()}`);
      await onGraphUpdated();
    } catch (err) {
      if (err instanceof ApiProblemError) {
        setProblem(err.problem);
      } else {
        setProblem({
          title: "Ingestion Failed",
          status: 500,
          detail: err instanceof Error ? err.message : "Unknown error",
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (!graph) {
    return (
      <section className="panel empty-state">
        <h2>No Vault Selected</h2>
        <p className="muted">Select a target graph vault to manage ingestion and ontology schema.</p>
      </section>
    );
  }

  return (
    <div className="workbench-grid">
      <section className="panel" aria-label="Document and Code Ingestion Pipeline">
        <h2>Document, Code &amp; SQL Ingestion</h2>
        <p className="muted">
          Extract entities and relationship triples into <strong>{graph.name}</strong> using{" "}
          <code>[[wiki_links]]</code> or <code>import module</code> syntax.
        </p>

        {isReadOnly && (
          <div className="alert-warn" role="status">
            <strong>RBAC Guardrail Active:</strong> Your current session role (Compliance Auditor) is
            read-only. Switch to Principal Architect or Ontology Engineer in the header to ingest nodes.
          </div>
        )}

        <form className="form-stack" onSubmit={(e) => void handleIngest(e)}>
          <div className="form-row-2">
            <div>
              <label htmlFor="doc-id" className="field-label">Entity ID</label>
              <input
                id="doc-id"
                className="input"
                value={docId}
                onChange={(e) => setDocId(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="doc-label" className="field-label">Display Label</label>
              <input
                id="doc-label"
                className="input"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row-2">
            <div>
              <label htmlFor="doc-kind" className="field-label">Ontology Class</label>
              <select
                id="doc-kind"
                className="input"
                value={kind}
                onChange={(e) => setKind(e.target.value)}
              >
                {graph.schema_classes.map((sc) => (
                  <option key={sc.name} value={sc.name}>
                    {sc.name} ({sc.popia_scope})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="doc-rel" className="field-label">Relationship Verb</label>
              <input
                id="doc-rel"
                className="input"
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row-2">
            <div>
              <label htmlFor="doc-source" className="field-label">Source File Path</label>
              <input
                id="doc-source"
                className="input"
                value={source}
                onChange={(e) => setSource(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="doc-idem" className="field-label">Idempotency-Key</label>
              <input
                id="doc-idem"
                className="input"
                value={idemKey}
                onChange={(e) => setIdemKey(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="doc-content" className="field-label">Source Content / Triples</label>
            <textarea
              id="doc-content"
              className="code-textarea"
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting || isReadOnly}
          >
            {submitting ? "Ingesting & Indexing..." : "Ingest into Active Vault"}
          </button>
        </form>

        {problem && (
          <div className="alert-error" role="alert">
            <strong>RFC 7807 ({problem.status}): {problem.title}</strong>
            <p>{problem.detail}</p>
          </div>
        )}

        {receipt && (
          <div className="alert-success" role="status">
            <strong>Ingestion Committed ({receipt.idempotent_replay ? "Replay" : "Created"})</strong>
            <p className="tabular">
              Entity <code>{receipt.ingested_node_id}</code> merged with{" "}
              {receipt.extracted_edges.length} extracted edges. Vault now holds {receipt.node_count}{" "}
              entities and {receipt.edge_count} edges.
            </p>
          </div>
        )}
      </section>

      <section className="panel" aria-label="Ontology Schema Registry">
        <div className="panel-header-row">
          <h2>Ontology Schema Registry</h2>
          <span className="badge tabular">{graph.schema_classes.length} Classes</span>
        </div>
        <p className="muted">
          Canonical entity classes enforced for {graph.organization} ({graph.classification}).
        </p>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Class</th>
                <th>POPIA Scope</th>
                <th>Cardinality</th>
                <th className="num-col">Entities</th>
              </tr>
            </thead>
            <tbody>
              {graph.schema_classes.map((sc) => {
                const count = graph.nodes.filter((n) => n.kind === sc.name).length;
                return (
                  <tr key={sc.name}>
                    <td>
                      <span className="class-cell">
                        <span
                          className="dot"
                          style={{ backgroundColor: sc.color }}
                          aria-hidden="true"
                        />
                        <strong>{sc.name}</strong>
                      </span>
                    </td>
                    <td>{sc.popia_scope}</td>
                    <td><code>{sc.cardinality}</code></td>
                    <td className="num-col tabular">{count}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
