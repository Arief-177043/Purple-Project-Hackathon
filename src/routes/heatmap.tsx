import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

import { api } from "@/lib/api/mockApi";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/heatmap")({
  head: () => ({
    meta: [
      { title: "Heatmap Analytics — Purplle SI" },
      { name: "description", content: "Zone-wise dwell time and visit density heatmap." },
    ],
  }),
  component: HeatmapPage,
});

function HeatmapPage() {
  const { data } = useQuery({ queryKey: ["zones"], queryFn: () => api.getZones() });
  const maxVisits = Math.max(...(data?.map((z) => z.visits) ?? [1]));
  const maxDwell = Math.max(...(data?.map((z) => z.dwellSeconds) ?? [1]));

  return (
    <>
      <PageHeader
        title="Heatmap Analytics"
        subtitle="Zone-wise dwell time and visit counts."
      />

      <div className="grid lg:grid-cols-2 gap-4">
        <HeatGrid
          title="Visit Density"
          data={data ?? []}
          max={maxVisits}
          formatter={(v) => v.toLocaleString()}
          metric="visits"
          color="var(--chart-1)"
        />
        <HeatGrid
          title="Avg Dwell Time"
          data={data ?? []}
          max={maxDwell}
          formatter={(v) => `${Math.floor(v / 60)}m ${v % 60}s`}
          metric="dwellSeconds"
          color="var(--chart-3)"
        />
      </div>

      <div className="mt-4 rounded-xl border border-border bg-card p-5">
        <h2 className="text-sm font-semibold mb-4">Zone Breakdown</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-muted-foreground border-b border-border">
                <th className="py-2 pr-4">Zone</th>
                <th className="py-2 pr-4">Visits</th>
                <th className="py-2 pr-4">Avg Dwell</th>
                <th className="py-2 pr-4">Intensity</th>
              </tr>
            </thead>
            <tbody>
              {data?.map((z) => (
                <tr key={z.zone} className="border-b border-border/50">
                  <td className="py-3 pr-4 font-medium">{z.zone}</td>
                  <td className="py-3 pr-4">{z.visits.toLocaleString()}</td>
                  <td className="py-3 pr-4">
                    {Math.floor(z.dwellSeconds / 60)}m {z.dwellSeconds % 60}s
                  </td>
                  <td className="py-3 pr-4">
                    <div className="h-2 w-40 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-accent"
                        style={{ width: `${(z.visits / maxVisits) * 100}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function HeatGrid({
  title,
  data,
  max,
  formatter,
  metric,
  color,
}: {
  title: string;
  data: { zone: string; visits: number; dwellSeconds: number }[];
  max: number;
  formatter: (v: number) => string;
  metric: "visits" | "dwellSeconds";
  color: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-sm font-semibold mb-4">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {data.map((z) => {
          const intensity = z[metric] / max;
          return (
            <div
              key={z.zone}
              className="relative aspect-square rounded-lg border border-border overflow-hidden p-3 flex flex-col justify-between"
              style={{
                background: `linear-gradient(135deg, color-mix(in oklab, ${color} ${Math.max(15, intensity * 70)}%, transparent), color-mix(in oklab, ${color} ${intensity * 30}%, transparent))`,
              }}
            >
              <div className="text-xs font-medium text-foreground/90">{z.zone}</div>
              <div>
                <div className="text-lg font-semibold">{formatter(z[metric])}</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">
                  {(intensity * 100).toFixed(0)}% intensity
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
