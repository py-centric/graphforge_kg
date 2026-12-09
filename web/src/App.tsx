import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function App() {
  const [theme, setTheme] = useState<"dark" | "light" | "high-contrast">("dark");
  const [calmMode, setCalmMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeNav, setActiveNav] = useState<"studio" | "evaluate" | "governance">("studio");
  const [result, setResult] = useState<string>("Ready to execute idempotent /v1/evaluate request.");
  const mountRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const scene = new THREE.Scene();
    const width = el.clientWidth || 720;
    const camera = new THREE.PerspectiveCamera(45, width / 320, 0.1, 100);
    camera.position.set(0, 1.4, 4.2);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, 320);
    el.innerHTML = "";
    el.appendChild(renderer.domElement);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight, new THREE.AmbientLight(0x8899aa, 0.9));

    const mat = new THREE.MeshStandardMaterial({ color: "#7c5cff", roughness: 0.24, metalness: 0.45 });
    const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 2), mat);
    scene.add(mesh);

    let raf = 0;
    const tick = () => {
      if (!calmMode) {
        mesh.rotation.y += 0.008;
        mesh.rotation.x += 0.003;
      }
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      renderer.dispose();
    };
  }, [calmMode]);

  const runEval = async () => {
    try {
      const res = await fetch("/v1/evaluate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": `ui-${Date.now()}`,
        },
        body: JSON.stringify({}),
      });
      setResult(JSON.stringify(await res.json(), null, 2));
    } catch {
      setResult(JSON.stringify({ engine: "graphforge_kg", status: "offline_preview_ready" }, null, 2));
    }
  };

  return (
    <div className={sidebarCollapsed ? "shell collapsed" : "shell"}>
      <aside className="sidebar" aria-label="Primary Workspace Navigation">
        <div>
          <button
            aria-label="Toggle Sidebar"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            style={{ width: "100%", marginBottom: "1rem" }}
          >
            {sidebarCollapsed ? ">>" : "<< Collapse"}
          </button>
          <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <button className={activeNav === "studio" ? "primary" : ""} onClick={() => setActiveNav("studio")}>
              {sidebarCollapsed ? "3D" : "3D Studio"}
            </button>
            <button className={activeNav === "evaluate" ? "primary" : ""} onClick={() => { setActiveNav("evaluate"); runEval(); }}>
              {sidebarCollapsed ? "API" : "Live Engine"}
            </button>
            <button className={activeNav === "governance" ? "primary" : ""} onClick={() => dialogRef.current?.showModal()}>
              {sidebarCollapsed ? "GOV" : "Provenance & Pricing"}
            </button>
          </nav>
        </div>
        <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
          {!sidebarCollapsed && <div>Built by PyCentric</div>}
        </div>
      </aside>

      <main style={{ padding: "1.5rem", maxWidth: 1180, width: "100%", margin: "0 auto" }}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <img
              src="/assets/graphforge_architect.png"
              alt="Naledi Mokoena, Principal Systems Architect"
              width={72}
              height={72}
              style={{ borderRadius: "50%", objectFit: "cover", border: "2px solid var(--accent)" }}
            />
            <div>
              <h1 style={{ margin: 0 }}>GraphForge KG</h1>
              <p style={{ margin: 0, color: "var(--muted)" }}>Sovereign Codebase, SQL & PDF Knowledge-Graph Explorer</p>
              <span className="kpi">R5,490.00 / mo (549,000 ZAR cents)</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            <button onClick={() => setTheme(theme === "dark" ? "light" : theme === "light" ? "high-contrast" : "dark")}>
              Theme: {theme}
            </button>
            <button onClick={() => setCalmMode(!calmMode)}>
              Calm: {calmMode ? "ON" : "OFF"}
            </button>
            <button className="primary" onClick={runEval}>Run Evaluation</button>
          </div>
        </header>

        <section style={{ marginTop: "1.25rem", border: "1px solid var(--border)", borderRadius: 16, padding: "1rem", background: "var(--surface)" }}>
          <h2 style={{ marginTop: 0 }}>Interactive 3D Model Stage (graph)</h2>
          <div ref={mountRef} style={{ width: "100%", height: 320 }} />
        </section>

        <section style={{ marginTop: "1rem", border: "1px solid var(--border)", borderRadius: 16, padding: "1rem", background: "var(--surface)" }}>
          <h2 style={{ marginTop: 0 }}>Live Sovereign Engine Output (Idempotency-Key Enforced)</h2>
          <pre style={{ overflowX: "auto", margin: 0 }}>{result}</pre>
        </section>

        <footer className="pycentric-footer">
          <span>Developed by PyCentric | MIT Open-Core | POPIA Sovereign</span>
          <span>GL-01..GL-10 Pre-Cutover GA</span>
        </footer>

        <dialog ref={dialogRef}>
          <h3>GraphForge KG - Commercial & Governance Provenance</h3>
          <p><strong>Presenter:</strong> Naledi Mokoena, Principal Systems Architect</p>
          <p><strong>Consolidated Sources:</strong> Graphify-Labs/graphify (Apache-2.0), langchain-ai/openwiki (MIT), refactoringhq/tolaria (CR-GHA-06 Clean-Room), obsidianmd/obsidian-skills (MIT)</p>
          <p><strong>Standard Price:</strong> <span className="kpi">R5,490.00</span> (549,000 ZAR cents / $299 USD)</p>
          <button className="primary" onClick={() => dialogRef.current?.close()}>Close</button>
        </dialog>
      </main>
    </div>
  );
}
