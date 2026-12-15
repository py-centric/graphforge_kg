import React, { useCallback, useEffect, useRef, useState } from "react";
import { fetchVaultGraph, fetchVaults } from "./api";
import { ExportPanel, SettingsPanel } from "./components/ExportAndSettings";
import { GraphCanvas } from "./components/GraphCanvas";
import { IngestionManager } from "./components/IngestionManager";
import { OnboardingBanner, ShortcutsModal } from "./components/Modals";
import { QueryWorkbench } from "./components/QueryWorkbench";
import type { NavTab, RbacRole, ThemeMode, VaultGraph, VaultSummary } from "./types";

const NAV_ITEMS: { id: NavTab; label: string; short: string; keyHint: string }[] = [
  { id: "explorer", label: "Graph Explorer", short: "KG", keyHint: "1" },
  { id: "workbench", label: "Cypher & GraphRAG", short: "RAG", keyHint: "2" },
  { id: "ingestion", label: "Ingestion & Schema", short: "ING", keyHint: "3" },
  { id: "export", label: "Export Ontology", short: "EXP", keyHint: "4" },
  { id: "settings", label: "Governance & Settings", short: "GOV", keyHint: "5" },
];

export function App() {
  const [theme, setTheme] = useState<ThemeMode>("obsidian");
  const [calmMode, setCalmMode] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem("pycentric_calm_mode") === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.dataset.calm = calmMode ? "true" : "false";
    try {
      window.localStorage.setItem("pycentric_calm_mode", String(calmMode));
    } catch {
      // Ignore storage errors
    }
  }, [calmMode]);
  const [activeTab, setActiveTab] = useState<NavTab>("explorer");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [rbacRole, setRbacRole] = useState<RbacRole>("Principal Architect (Admin)");
  const [vaults, setVaults] = useState<VaultSummary[]>([]);
  const [activeVaultId, setActiveVaultId] = useState<string>("vault-banking-ontology");
  const [graph, setGraph] = useState<VaultGraph | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [highlightedPath, setHighlightedPath] = useState<string[]>([]);
  const [pendingQuery, setPendingQuery] = useState<string>("");
  const [shortcutsOpen, setShortcutsOpen] = useState<boolean>(false);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(true);

  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document
      .querySelector('meta[name="color-scheme"]')
      ?.setAttribute("content", theme === "daylight" ? "light" : "dark");
  }, [theme]);

  const loadWorkspace = useCallback(async (vaultId: string) => {
    setLoading(true);
    setLoadError(null);
    try {
      const [vaultList, vaultData] = await Promise.all([
        fetchVaults(),
        fetchVaultGraph(vaultId),
      ]);
      setVaults(vaultList);
      setGraph(vaultData);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : "Unable to connect to GraphForge KG sovereign API.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadWorkspace(activeVaultId);
  }, [activeVaultId, loadWorkspace]);

  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const inField = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if (e.key === "Escape") {
        setShortcutsOpen(false);
        return;
      }
      if (inField) return;
      if (e.key === "?") {
        e.preventDefault();
        setShortcutsOpen((prev) => !prev);
      } else if (e.key === "/") {
        e.preventDefault();
        setActiveTab("explorer");
        setTimeout(() => searchRef.current?.focus(), 20);
      } else if (e.key === "1") {
        setActiveTab("explorer");
      } else if (e.key === "2") {
        setActiveTab("workbench");
      } else if (e.key === "3") {
        setActiveTab("ingestion");
      } else if (e.key === "4") {
        setActiveTab("export");
      } else if (e.key === "5") {
        setActiveTab("settings");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const cycleTheme = () => {
    setTheme((prev) =>
      prev === "obsidian" ? "daylight" : prev === "daylight" ? "high-contrast" : "obsidian",
    );
  };

  const activeVaultSummary = vaults.find((v) => v.id === activeVaultId);

  return (
    <div className={sidebarCollapsed ? "app-shell collapsed" : "app-shell"} data-theme={theme}>
      <aside className="sidebar" aria-label="Primary Studio Navigation">
        <div className="sidebar-top">
          <div className="brand-row">
            <div className="brand-mark" aria-hidden="true">GF</div>
            {!sidebarCollapsed && (
              <div className="brand-text">
                <span className="brand-name">GraphForge KG</span>
                <span className="brand-sub">Sovereign Ontology Studio</span>
              </div>
            )}
          </div>

          <button
            type="button"
            className="btn btn-sm collapse-btn"
            aria-label="Toggle navigation rail"
            onClick={() => setSidebarCollapsed((c) => !c)}
          >
            {sidebarCollapsed ? ">" : "< Collapse"}
          </button>

          <nav className="nav-list" aria-label="Workspace Views">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={activeTab === item.id ? "nav-item active" : "nav-item"}
                aria-current={activeTab === item.id ? "page" : undefined}
                onClick={() => setActiveTab(item.id)}
              >
                <span className="nav-label">
                  {sidebarCollapsed ? item.short : item.label}
                </span>
                {!sidebarCollapsed && <kbd className="kbd kbd-subtle">{item.keyHint}</kbd>}
              </button>
            ))}
          </nav>
        </div>

        <div className="sidebar-footer">
          <button
            type="button"
            className="btn btn-sm full-width"
            onClick={() => setShortcutsOpen(true)}
          >
            {sidebarCollapsed ? "?" : "Keyboard Shortcuts ( ? )"}
          </button>
          {!sidebarCollapsed && (
            <div className="org-footprint">
              <span>PyCentric Sovereign Cloud</span>
              <span className="tabular">R5,490.00 / mo | MIT</span>
            </div>
          )}
        </div>
      </aside>

      <div className="workspace-column">
        <header className="topbar">
          <div className="topbar-left">
            <div className="vault-switcher">
              <label htmlFor="vault-select" className="label-sm">
                Organization / Graph Vault
              </label>
              <select
                id="vault-select"
                className="input vault-select"
                value={activeVaultId}
                onChange={(e) => {
                  setActiveVaultId(e.target.value);
                  setHighlightedPath([]);
                }}
              >
                {vaults.length > 0 ? (
                  vaults.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.organization} / {v.name}
                    </option>
                  ))
                ) : (
                  <option value="vault-banking-ontology">
                    PyCentric Sovereign Holdings / Core Banking Ontology
                  </option>
                )}
              </select>
            </div>

            {activeVaultSummary && (
              <div className="kpi-strip" aria-label="Active Vault Telemetry">
                <div className="kpi-cell">
                  <span className="label-sm">Entities</span>
                  <strong className="tabular">{graph?.node_count ?? activeVaultSummary.node_count}</strong>
                </div>
                <div className="kpi-cell">
                  <span className="label-sm">Edges</span>
                  <strong className="tabular">{graph?.edge_count ?? activeVaultSummary.edge_count}</strong>
                </div>
                <div className="kpi-cell">
                  <span className="label-sm">Classification</span>
                  <strong>{activeVaultSummary.classification}</strong>
                </div>
              </div>
            )}
          </div>

          <div className="topbar-right">
            <div className="session-pill" title="Active Enterprise RBAC Session">
              <img
                src="/assets/graphforge_architect.png"
                alt="Naledi Mokoena"
                width={32}
                height={32}
                className="avatar"
              />
              <div className="session-meta">
                <span className="session-name">Naledi Mokoena</span>
                <span className="session-role">{rbacRole}</span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setCalmMode((prev) => !prev)}
              aria-pressed={calmMode}
              title="Calm Mode (reduce motion & saturate)"
            >
              {calmMode ? "Calm: On" : "Calm"}
            </button>

            <button
              type="button"
              className="btn btn-sm"
              onClick={cycleTheme}
              aria-label="Switch color theme"
            >
              Theme: {theme}
            </button>
          </div>
        </header>

        <main className="main-content">
          {showOnboarding && (
            <OnboardingBanner
              onDismiss={() => setShowOnboarding(false)}
              onOpenWorkbench={() => {
                setShowOnboarding(false);
                setActiveTab("workbench");
              }}
            />
          )}

          {loadError && (
            <div className="alert-error" role="alert">
              <div>
                <strong>Sovereign API Connection Error</strong>
                <p>{loadError}</p>
              </div>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => void loadWorkspace(activeVaultId)}
              >
                Retry Connection
              </button>
            </div>
          )}

          {activeTab === "explorer" && (
            <GraphCanvas
              graph={graph}
              loading={loading}
              highlightedPath={highlightedPath}
              searchRef={searchRef}
              onJumpToQuery={(nodeId) => {
                setPendingQuery(`Trace upstream and downstream lineage for ${nodeId} with POPIA citations.`);
                setActiveTab("workbench");
              }}
            />
          )}

          {activeTab === "workbench" && (
            <QueryWorkbench
              key={`${activeVaultId}-${pendingQuery}`}
              vaultId={activeVaultId}
              vaultName={graph?.name || activeVaultId}
              initialQuery={pendingQuery}
              onPathDiscovered={setHighlightedPath}
            />
          )}

          {activeTab === "ingestion" && (
            <IngestionManager
              graph={graph}
              rbacRole={rbacRole}
              onGraphUpdated={() => loadWorkspace(activeVaultId)}
            />
          )}

          {activeTab === "export" && (
            <ExportPanel
              vaultId={activeVaultId}
              vaultName={graph?.name || activeVaultId}
            />
          )}

          {activeTab === "settings" && (
            <SettingsPanel
              theme={theme}
              onThemeChange={setTheme}
              rbacRole={rbacRole}
              onRbacChange={setRbacRole}
            />
          )}
        </main>

        <footer className="studio-footer">
          <span>GraphForge KG Enterprise v1.0 | Developed by PyCentric | MIT Open-Core</span>
          <span className="tabular">Region: {graph?.region || "af-south-1 (Johannesburg)"} | POPIA S19 Sovereign</span>
        </footer>
      </div>

      <ShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
    </div>
  );
}
