import React from "react";

interface ShortcutsModalProps {
  open: boolean;
  onClose: () => void;
}

const SHORTCUTS = [
  { keys: "1", action: "Open Knowledge Graph Explorer" },
  { keys: "2", action: "Open Cypher & GraphRAG Workbench" },
  { keys: "3", action: "Open Ingestion & Schema Manager" },
  { keys: "4", action: "Open Export Workspace" },
  { keys: "5", action: "Open Governance & Settings" },
  { keys: "/", action: "Focus Entity Search Filter" },
  { keys: "Ctrl + Enter", action: "Execute Cypher / GraphRAG Query" },
  { keys: "?", action: "Toggle Keyboard Shortcuts Reference" },
  { keys: "Esc", action: "Close Active Modal" },
];

export function ShortcutsModal({ open, onClose }: ShortcutsModalProps) {
  if (!open) return null;
  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortcuts-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header-row">
          <h2 id="shortcuts-title">Keyboard Shortcuts</h2>
          <button type="button" className="btn btn-sm" onClick={onClose} aria-label="Close shortcuts">
            Esc
          </button>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Shortcut</th>
                <th>Workspace Action</th>
              </tr>
            </thead>
            <tbody>
              {SHORTCUTS.map((s) => (
                <tr key={s.keys}>
                  <td><kbd className="kbd">{s.keys}</kbd></td>
                  <td>{s.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

interface OnboardingBannerProps {
  onDismiss: () => void;
  onOpenWorkbench: () => void;
}

export function OnboardingBanner({ onDismiss, onOpenWorkbench }: OnboardingBannerProps) {
  return (
    <section className="onboarding-banner" aria-label="Enterprise Studio Quickstart">
      <div>
        <strong>GraphForge KG Enterprise Studio Ready</strong>
        <p className="muted">
          Inspect multi-tenant ontologies, trace POPIA S19 lineage with SHA-256 citations, or press{" "}
          <kbd className="kbd">?</kbd> for keyboard navigation.
        </p>
      </div>
      <div className="toolbar-group">
        <button type="button" className="btn btn-primary btn-sm" onClick={onOpenWorkbench}>
          Launch GraphRAG Query
        </button>
        <button type="button" className="btn btn-sm" onClick={onDismiss}>
          Dismiss
        </button>
      </div>
    </section>
  );
}
