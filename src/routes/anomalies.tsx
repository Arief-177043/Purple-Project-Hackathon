import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, Eye, TrendingDown, Users2, WifiOff } from "lucide-react";

import { api } from "@/lib/api/mockApi";
import type { AnomalyKind } from "@/lib/types";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/anomalies")({
  head: () => ({
    meta: [
      { title: "Anomaly Center — Purplle SI" },
      { name: "description", content: "Detected anomalies across cameras and zones." },
    ],
  }),
  component: AnomaliesPage,
});

const ICONS: Record<AnomalyKind, React.ComponentType<{ className?: string }>> = {
  "Queue Spike": Users2,
  "Conversion Drop": TrendingDown,
  "Dead Zone": Eye,
  "Stale Feed": WifiOff,
};

const SEVERITY = {
  low: "bg-info/15 text-info border-info/30",
  medium: "bg-warning/15 text-warning border-warning/30",
  high: "bg-destructive/15 text-destructive border-destructive/30",
} as const;

function AnomaliesPage() {
  const { data } = useQuery({ queryKey: ["anomalies"], queryFn: () => api.getAnomalies(), refetchInterval: 15000 });

  const summary = (["Queue Spike", "Conversion Drop", "Dead Zone", "Stale Feed"] as AnomalyKind[]).map((k) => ({
    kind: k,
    count: data?.filter((a) => a.kind === k).length ?? 0,
  }));

  return (
    <>
      <PageHeader
        title="Anomaly Center"
        subtitle="Automated detections from the store intelligence pipeline."
        actions={
          <div className="flex items-center gap-2 text-xs">
            <AlertTriangle className="size-4 text-warning" />
            <span className="text-muted-foreground">{data?.length ?? 0} active</span>
          </div>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {summary.map((s) => {
          const Icon = ICONS[s.kind];
          return (
            <div key={s.kind} className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-lg bg-muted grid place-items-center">
                  <Icon className="size-5 text-warning" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">{s.kind}</div>
                  <div className="text-xl font-semibold">{s.count}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="text-sm font-semibold">Active Alerts</h2>
        </div>
        <div className="divide-y divide-border">
          {data?.map((a) => {
            const Icon = ICONS[a.kind];
            return (
              <div key={a.id} className="px-5 py-4 flex items-start gap-4 hover:bg-muted/30 transition-colors">
                <div className={`size-10 rounded-lg border grid place-items-center ${SEVERITY[a.severity]}`}>
                  <Icon className="size-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-sm">{a.kind}</span>
                    <span className={`text-[10px] uppercase tracking-wider rounded px-1.5 py-0.5 border ${SEVERITY[a.severity]}`}>
                      {a.severity}
                    </span>
                    <span className="text-xs text-muted-foreground">#{a.id}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{a.message}</p>
                  <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                    {a.zone && <span>Zone: {a.zone}</span>}
                    {a.cameraId && <span>{a.cameraId}</span>}
                    <span>{new Date(a.detectedAt).toLocaleTimeString()}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
