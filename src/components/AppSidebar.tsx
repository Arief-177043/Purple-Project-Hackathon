import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  Camera,
  Filter,
  LayoutDashboard,
  Map,
  Radio,
} from "lucide-react";

const nav = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/funnel", label: "Funnel", icon: Filter },
  { to: "/heatmap", label: "Heatmap", icon: Map },
  { to: "/anomalies", label: "Anomalies", icon: AlertTriangle },
  { to: "/cameras", label: "Cameras", icon: Camera },
  { to: "/events", label: "Live Events", icon: Radio },
] as const;

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col bg-sidebar border-r border-sidebar-border">
      <div className="h-16 px-5 flex items-center gap-2 border-b border-sidebar-border">
        <div className="size-9 rounded-lg bg-gradient-to-br from-primary to-accent grid place-items-center shadow-lg shadow-primary/30">
          <Activity className="size-5 text-primary-foreground" />
        </div>
        <div className="leading-tight">
          <div className="text-sm font-semibold text-sidebar-foreground">Purplle SI</div>
          <div className="text-[10px] text-muted-foreground uppercase tracking-wider">
            Tech Challenge 2026
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {nav.map((item) => {
          const active = pathname === item.to;
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
              }`}
            >
              <Icon className="size-4" />
              {item.label}
              {active && <span className="ml-auto size-1.5 rounded-full bg-primary" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="rounded-lg bg-sidebar-accent/40 p-3">
          <div className="flex items-center gap-2 text-xs text-success">
            <span className="size-2 rounded-full bg-success animate-pulse" />
            All systems operational
          </div>
          <div className="mt-1 text-[11px] text-muted-foreground">
            5 cameras • 4 online
          </div>
        </div>
      </div>
    </aside>
  );
}
