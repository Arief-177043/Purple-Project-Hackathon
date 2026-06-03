import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  DollarSign,
  Timer,
  TrendingUp,
  Users,
  UserCheck,
  Users2,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { api } from "@/lib/api/mockApi";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview — Purplle Store Intelligence" },
      { name: "description", content: "Real-time store traffic, conversion and revenue metrics." },
    ],
  }),
  component: OverviewPage,
});

function OverviewPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["overview"],
    queryFn: () => api.getOverview(),
    refetchInterval: 10000,
  });

  return (
    <>
      <PageHeader
        title="Overview"
        subtitle="Real-time store intelligence across all monitored zones."
        actions={
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-success animate-pulse" />
            Live • updates every 10s
          </div>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <StatCard
          label="Total Visitors"
          value={data?.totalVisitors.toLocaleString() ?? "—"}
          delta={data?.visitorsDelta}
          icon={Users}
          accent="primary"
        />
        <StatCard
          label="Active Visitors"
          value={data?.activeVisitors ?? "—"}
          icon={UserCheck}
          hint="currently in-store"
          accent="info"
        />
        <StatCard
          label="Conversion Rate"
          value={data ? `${data.conversionRate}%` : "—"}
          delta={data?.conversionDelta}
          icon={TrendingUp}
          accent="success"
        />
        <StatCard
          label="Queue Depth"
          value={data?.queueDepth ?? "—"}
          icon={Users2}
          hint="billing counter"
          accent="warning"
        />
        <StatCard
          label="Avg Dwell Time"
          value={data ? `${Math.floor(data.avgDwellTime / 60)}m ${data.avgDwellTime % 60}s` : "—"}
          icon={Timer}
          accent="info"
        />
        <StatCard
          label="Revenue (Today)"
          value={data ? `₹${data.revenue.toLocaleString()}` : "—"}
          delta={data?.revenueDelta}
          icon={DollarSign}
          accent="success"
        />
      </div>

      <div className="mt-6 rounded-xl border border-border bg-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold">Traffic & Conversions</h2>
            <p className="text-xs text-muted-foreground">Last 24 hours</p>
          </div>
          <Activity className="size-4 text-muted-foreground" />
        </div>
        <div className="h-[320px]">
          {isLoading || !data ? (
            <div className="h-full grid place-items-center text-sm text-muted-foreground">
              Loading…
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.trafficSeries}>
                <defs>
                  <linearGradient id="gVisitors" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gConv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-3)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--chart-3)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="time" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    color: "var(--popover-foreground)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="visitors"
                  stroke="var(--chart-1)"
                  fill="url(#gVisitors)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="conversions"
                  stroke="var(--chart-3)"
                  fill="url(#gConv)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </>
  );
}
