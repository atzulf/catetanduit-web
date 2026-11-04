export type EnvelopeStatus = "SAFE" | "WARNING" | "EXCEEDED";

export interface TechStackItem {
  name: string;
  role: string;
}

export interface ArchitectureNode {
  id: string;
  name: string;
  layer: string;
  tagline: string;
  description: string;
  specs: string[];
  metrics: string;
}

export interface HealthCheckResponse {
  status: "healthy" | "degraded";
  service: string;
  version: string;
  uptime: string;
  timestamp: string;
  latencyMs: number;
  database: string;
  checks: {
    transactions: string;
    budgets: string;
    pacingEngine: string;
  };
}
