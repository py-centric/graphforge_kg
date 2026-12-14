export type ThemeMode = "obsidian" | "daylight" | "high-contrast";

export type NavTab = "explorer" | "workbench" | "ingestion" | "export" | "settings";

export type RbacRole =
  | "Principal Architect (Admin)"
  | "Ontology Engineer (Editor)"
  | "Compliance Auditor (Read-Only)";

export interface VaultSummary {
  id: string;
  name: string;
  organization: string;
  classification: string;
  region: string;
  updated_at: string;
  node_count: number;
  edge_count: number;
  schema_class_count: number;
}

export interface SchemaClass {
  name: string;
  color: string;
  popia_scope: string;
  cardinality: string;
}

export interface GraphNode {
  id: string;
  label: string;
  kind: string;
  source: string;
  tokens: number;
  x: number;
  y: number;
  properties: Record<string, string | number | boolean>;
}

export interface GraphEdge {
  source: string;
  target: string;
  relation: string;
  weight: number;
}

export interface HubMetric {
  id: string;
  label: string;
  degree: number;
  centrality: number;
}

export interface VaultGraph {
  id: string;
  name: string;
  organization: string;
  classification: string;
  region: string;
  updated_at: string;
  node_count: number;
  edge_count: number;
  schema_classes: SchemaClass[];
  nodes: GraphNode[];
  edges: GraphEdge[];
  top_hubs: HubMetric[];
}

export interface Citation {
  node_id: string;
  label: string;
  kind: string;
  source: string;
  chunk_hash: string;
  confidence: number;
  excerpt: string;
}

export interface QueryResult {
  vault_id: string;
  mode: string;
  query: string;
  summary: string;
  matched_node_ids: string[];
  matched_edge_count: number;
  shortest_path: string[];
  citations: Citation[];
  latency_ms: number;
}

export interface ExportPayload {
  vault_id: string;
  format: string;
  mime_type: string;
  filename: string;
  content: string;
}

export interface PopiaRetention {
  service: string;
  policy: string;
  data_residency: string;
  retention_ttl_days: number;
  erasure_sla_ms: number;
  zero_raw_identifiers: boolean;
}

export interface ErasureReceipt {
  status: string;
  subject_blind_index: string;
  erasure_ms: number;
  within_500ms_sla: boolean;
  popia_section_19_compliant: boolean;
}

export interface IngestReceipt {
  vault_id: string;
  ingested_node_id: string;
  extracted_edges: GraphEdge[];
  node_count: number;
  edge_count: number;
  idempotent_replay: boolean;
}

export interface ProblemDetails {
  type?: string;
  title: string;
  status: number;
  detail: string;
}
