import React, { useEffect, useState } from "react";
import { fetchPopiaRetention, fetchVaultExport, revokeSubjectIdentity } from "../api";
import type { ErasureReceipt, ExportPayload, PopiaRetention, RbacRole, ThemeMode } from "../types";

interface ExportPanelProps {
  vaultId: string;
  vaultName: string;
}

const FORMATS: { id: "jsonld" | "graphml" | "csv" | "markdown"; title: string; desc: string }[] = [
  { id: "jsonld", title: "JSON-LD", desc: "W3C Linked Data ontology graph with @context" },
  { id: "graphml", title: "GraphML", desc: "XML topology for Neo4j, Gephi, and Cytoscape" },
  { id: "csv", title: "CSV Triples", desc: "Tabular source-relation-target weights" },
  { id: "markdown", title: "Markdown", desc: "Executive compliance and lineage audit table" },
];

export function ExportPanel({ vaultId, vaultName }: ExportPanelProps) {
  const [format, setFormat] = useState<"jsonld" | "graphml" | "csv" | "markdown">("jsonld");
  const [payload, setPayload] = useState<ExportPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchVaultExport(vaultId, format)
      .then((res) => {
        if (active) setPayload(res);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [vaultId, format]);

  const handleCopy = async () => {
    if (!payload) return;
    await navigator.clipboard?.writeText(payload.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    if (!payload) return;
    const blob = new Blob([payload.content], { type: payload.mime_type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = payload.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="panel" aria-label="Ontology Export Workspace">
      <div className="panel-header-row">
        <div>
          <h2>Ontology &amp; Lineage Export</h2>
          <p className="muted">Deterministic serialization for {vaultName}.</p>
        </div>
        <div className="toolbar-group">
          <button type="button" className="btn" onClick={() => void handleCopy()} disabled={!payload}>
            {copied ? "Copied" : "Copy Payload"}
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleDownload}
            disabled={!payload}
          >
            Download {payload?.filename || format}
          </button>
        </div>
      </div>

      <div className="format-grid" role="radiogroup" aria-label="Export Format">
        {FORMATS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="radio"
            aria-checked={format === f.id}
            className={format === f.id ? "format-card active" : "format-card"}
            onClick={() => setFormat(f.id)}
          >
            <strong>{f.title}</strong>
            <span className="muted">{f.desc}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="skeleton-canvas" aria-busy="true" />
      ) : (
        <pre className="code-block export-preview">{payload?.content || ""}</pre>
      )}
    </section>
  );
}

interface SettingsPanelProps {
  theme: ThemeMode;
  onThemeChange: (t: ThemeMode) => void;
  rbacRole: RbacRole;
  onRbacChange: (r: RbacRole) => void;
}

export function SettingsPanel({
  theme,
  onThemeChange,
  rbacRole,
  onRbacChange,
}: SettingsPanelProps) {
  const [retention, setRetention] = useState<PopiaRetention | null>(null);
  const [subjectId, setSubjectId] = useState("subject.audit@pycentric.co.za");
  const [erasure, setErasure] = useState<ErasureReceipt | null>(null);

  useEffect(() => {
    fetchPopiaRetention()
      .then(setRetention)
      .catch(() => setRetention(null));
  }, []);

  const triggerErasure = async () => {
    const res = await revokeSubjectIdentity(subjectId);
    setErasure(res);
  };

  return (
    <div className="workbench-grid">
      <section className="panel" aria-label="Workspace Appearance and RBAC Settings">
        <h2>Studio Appearance &amp; Accessibility</h2>
        <p className="muted">
          WCAG 2.2 AA/AAA contrast palettes with zero decorative motion.
        </p>

        <div className="format-grid" role="radiogroup" aria-label="Color Theme">
          {(
            [
              { id: "obsidian", label: "Obsidian Dark", desc: "#0B0F19 surface, Royal Violet accent" },
              { id: "daylight", label: "Daylight Ivory", desc: "#F8F7FC surface, High-clarity print" },
              { id: "high-contrast", label: "High-Contrast AAA", desc: "Pure black #000000, AAA borders" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={theme === opt.id}
              className={theme === opt.id ? "format-card active" : "format-card"}
              onClick={() => onThemeChange(opt.id)}
            >
              <strong>{opt.label}</strong>
              <span className="muted">{opt.desc}</span>
            </button>
          ))}
        </div>

        <div className="divider" />

        <h3>Session RBAC Posture</h3>
        <label htmlFor="rbac-select" className="field-label">Active Enterprise Role</label>
        <select
          id="rbac-select"
          className="input"
          value={rbacRole}
          onChange={(e) => onRbacChange(e.target.value as RbacRole)}
        >
          <option value="Principal Architect (Admin)">Principal Architect (Admin)</option>
          <option value="Ontology Engineer (Editor)">Ontology Engineer (Editor)</option>
          <option value="Compliance Auditor (Read-Only)">Compliance Auditor (Read-Only)</option>
        </select>

        <div className="divider" />

        <h3>Commercial Licensing &amp; Provenance</h3>
        <dl className="kv-list">
          <dt>Standard Subscription</dt>
          <dd className="tabular"><strong>R5,490.00 / mo</strong> (549,000 ZAR cents)</dd>
          <dt>License Posture</dt>
          <dd>MIT Open-Core (OSI Permissive)</dd>
          <dt>Data Residency</dt>
          <dd>{retention?.data_residency || "ZA-Sovereign"}</dd>
        </dl>
      </section>

      <section className="panel" aria-label="POPIA Section 19 Governance and Erasure">
        <h2>POPIA Section 19 Governance</h2>
        <p className="muted">
          Live cryptographic erasure SLA verification and zero-raw-PII blind indexing.
        </p>

        {retention && (
          <dl className="kv-list">
            <dt>Governance Policy</dt>
            <dd><code>{retention.policy}</code></dd>
            <dt>Retention TTL</dt>
            <dd className="tabular">{retention.retention_ttl_days} days</dd>
            <dt>Erasure SLA Ceiling</dt>
            <dd className="tabular">&lt; {retention.erasure_sla_ms} ms</dd>
            <dt>Zero Raw Identifiers</dt>
            <dd>{retention.zero_raw_identifiers ? "Enforced (HMAC-SHA256)" : "Disabled"}</dd>
          </dl>
        )}

        <div className="divider" />

        <h3>Cryptographic Erasure (DELETE /identity/revoke)</h3>
        <div className="inline-form">
          <input
            type="text"
            className="input"
            aria-label="Subject identifier to revoke"
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
          />
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => void triggerErasure()}
          >
            Execute Erasure
          </button>
        </div>

        {erasure && (
          <div className="alert-success" role="status">
            <strong>Identity Revoked ({erasure.erasure_ms.toFixed(3)} ms)</strong>
            <p className="tabular">
              Blind Index: <code>{erasure.subject_blind_index}</code> | Within 500ms SLA:{" "}
              <strong>{String(erasure.within_500ms_sla)}</strong>
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
