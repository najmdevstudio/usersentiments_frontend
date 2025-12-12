import type { ChatRequest, ChatResponseDto } from "../types/chat";

const API_BASE = "http://localhost:8080/api";

export async function sendChat(request: ChatRequest): Promise<ChatResponseDto> {
  const res = await fetch(`${API_BASE}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!res.ok) {
    throw new Error("An Error Occured: ${res.status}");
  }

  return res.json();
}

export interface MetricsSummary {
  totalConversations: number;
  successRate: number;
  avgLatencyMs: number;
  complaintRate: number;
}

export async function fetchMetricsSummary(): Promise<MetricsSummary> {
  const res = await fetch(`${API_BASE}/metrics-summary`);

  if (!res.ok) {
    throw new Error("An Error Occured: ${res.status}");
  }

  return res.json();
}
