import type {
  ErasureReceipt,
  ExportPayload,
  IngestReceipt,
  PopiaRetention,
  ProblemDetails,
  QueryResult,
  VaultGraph,
  VaultSummary,
} from "./types";

export class ApiProblemError extends Error {
  problem: ProblemDetails;
  constructor(problem: ProblemDetails) {
    super(problem.detail || problem.title);
    this.problem = problem;
  }
}

async function parseJsonOrThrow<T>(res: Response): Promise<T> {
  const text = await res.text();
  const data = text ? JSON.parse(text) : {};
  if (!res.ok) {
    const problem: ProblemDetails = {
      type: data.type,
      title: data.title || `HTTP ${res.status}`,
      status: data.status || res.status,
      detail: data.detail || res.statusText || "Request failed.",
    };
    throw new ApiProblemError(problem);
  }
  return data as T;
}

export async function fetchVaults(): Promise<VaultSummary[]> {
  const res = await fetch("/v1/vaults");
  const body = await parseJsonOrThrow<{ vaults: VaultSummary[] }>(res);
  return body.vaults;
}

export async function fetchVaultGraph(vaultId: string): Promise<VaultGraph> {
  const res = await fetch(`/v1/vaults/${encodeURIComponent(vaultId)}/graph`);
  return parseJsonOrThrow<VaultGraph>(res);
}

export async function runGraphQuery(
  vaultId: string,
  query: string,
  mode: "graphrag" | "cypher",
): Promise<QueryResult> {
  const res = await fetch(`/v1/vaults/${encodeURIComponent(vaultId)}/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, mode }),
  });
  return parseJsonOrThrow<QueryResult>(res);
}

export async function ingestVaultDocument(
  vaultId: string,
  payload: {
    id: string;
    label: string;
    kind: string;
    relation: string;
    source: string;
    content: string;
  },
  idempotencyKey: string,
): Promise<IngestReceipt> {
  const res = await fetch(`/v1/vaults/${encodeURIComponent(vaultId)}/ingest`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    },
    body: JSON.stringify(payload),
  });
  return parseJsonOrThrow<IngestReceipt>(res);
}

export async function fetchVaultExport(
  vaultId: string,
  format: "jsonld" | "graphml" | "csv" | "markdown",
): Promise<ExportPayload> {
  const res = await fetch(
    `/v1/vaults/${encodeURIComponent(vaultId)}/export?format=${encodeURIComponent(format)}`,
  );
  return parseJsonOrThrow<ExportPayload>(res);
}

export async function runEngineEvaluate(
  idempotencyKey: string,
): Promise<Record<string, unknown>> {
  const res = await fetch("/v1/evaluate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    },
    body: JSON.stringify({}),
  });
  return parseJsonOrThrow<Record<string, unknown>>(res);
}

export async function fetchPopiaRetention(): Promise<PopiaRetention> {
  const res = await fetch("/v1/popia/retention");
  return parseJsonOrThrow<PopiaRetention>(res);
}

export async function revokeSubjectIdentity(subjectId: string): Promise<ErasureReceipt> {
  const res = await fetch(
    `/identity/revoke?subject_id=${encodeURIComponent(subjectId)}`,
    { method: "DELETE" },
  );
  return parseJsonOrThrow<ErasureReceipt>(res);
}
