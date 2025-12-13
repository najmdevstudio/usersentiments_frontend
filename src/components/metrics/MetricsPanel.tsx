import { useEffect, useState } from "react";
import { fetchMetricsSummary } from "../../lib/api";
import type { MetricsSummary } from "../../lib/api";

export function MetricsPanel() {
  const [metrics, setMetrics] = useState<MetricsSummary | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        const data = await fetchMetricsSummary();
        if (isMounted) setMetrics(normalizeMetrics(data));
      } catch (e: any) {
        if (isMounted) setError(e.message ?? "Failed to load metrics");
      }
    }

    load();
    const id = setInterval(load, 10000);
    return () => {
      isMounted = false;
      clearInterval(id);
    };
  }, []);

  return (
    <div className="border border-slate-800 rounded-xl bg-slate-900/70 p-4 mt-2">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-100">Live Metrics</h3>
        <span className="text-[10px] text-slate-500">
          from Prometheus / Micrometer
        </span>
      </div>

      {error && <p className="text-xs text-rose-400 mb-2">{error}</p>}

      {!metrics ? (
        <p className="text-xs text-slate-500">Loading...</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <MetricTile
            label="Conversations"
            value={metrics.totalConversations.toLocaleString()}
          />
          <MetricTile
            label="Success Rate"
            value={metrics.successRate.toFixed(1) + "%"}
          />
          <MetricTile
            label="Avg Latency"
            value={metrics.avgLatencyMs.toFixed(0) + " ms"}
          />
          <MetricTile
            label="Complaint Rate"
            value={metrics.complaintRate.toFixed(1) + "%"}
          />
        </div>
      )}
    </div>
  );
}

function MetricTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 flex flex-col gap-1">
      <span className="text-[10px] text-slate-500">{label}</span>
      <span className="text-sm font-semibold text-slate-100">{value}</span>
    </div>
  );
}

function normalizeMetrics(m: MetricsSummary): MetricsSummary {
  return {
    totalConversations: m.totalConversations ?? 0,
    successRate: Number.isFinite(m.successRate) ? m.successRate : 0,
    avgLatencyMs: Number.isFinite(m.avgLatencyMs) ? m.avgLatencyMs : 0,
    complaintRate: Number.isFinite(m.complaintRate) ? m.complaintRate : 0,
  };
}
