import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { api } from "@/lib/api/mockApi";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/funnel")({
  head: () => ({
    meta: [
      { title: "Funnel Analytics — Purplle SI" },
      { name: "description", content: "Visitor funnel from entry to purchase." },
    ],
  }),
  component: FunnelPage,
});

const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-4)", "var(--chart-3)", "var(--chart-5)"];

function FunnelPage() {
  const { data } = useQuery({ queryKey: ["funnel"], queryFn: () => api.getFunnel() });
  const max = data?.[0]?.count ?? 1;

  return (
    <>
      <PageHeader
        title="Funnel Analytics"
        subtitle="Stage-by-stage conversion from store entry to purchase."
      />

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="text-sm font-semibold mb-4">Stage Volume</h2>
          <div className="h-[340px]">
            {data && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="vertical" margin={{ left: 30 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                  <XAxis type="number" stroke="var(--muted-foreground)" fontSize={11} />
                  <YAxis dataKey="stage" type="category" stroke="var(--muted-foreground)" fontSize={11} width={100} />
                  <Tooltip
                    contentStyle={{
                      background: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: 8,
                    }}
                  />
                  <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                    {data.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="text-sm font-semibold mb-4">Conversion Funnel</h2>
          <div className="space-y-3">
            {data?.map((s, i) => {
              const pct = (s.count / max) * 100;
              const dropFromTop = ((max - s.count) / max) * 100;
              return (
                <div key={s.stage}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium">{s.stage}</span>
                    <span className="text-muted-foreground">
                      {s.count.toLocaleString()} ({(100 - dropFromTop).toFixed(1)}%)
                    </span>
                  </div>
                  <div className="h-9 rounded-md bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-md transition-all"
                      style={{
                        width: `${pct}%`,
                        background: `linear-gradient(90deg, ${COLORS[i]}, color-mix(in oklab, ${COLORS[i]} 60%, transparent))`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
