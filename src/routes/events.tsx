import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  ArrowLeftRight,
  DoorClosed,
  DoorOpen,
  LogIn,
  RotateCcw,
  ShoppingBag,
  Timer,
  Users2,
  UserX,
} from "lucide-react";

import { api } from "@/lib/api/mockApi";
import type { EventType, LiveEvent } from "@/lib/types";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Live Event Feed — Purplle SI" },
      { name: "description", content: "Real-time event stream from in-store cameras." },
    ],
  }),
  component: EventsPage,
});

const META: Record<EventType, { color: string; icon: React.ComponentType<{ className?: string }> }> = {
  ENTRY: { color: "text-success border-success/30 bg-success/10", icon: DoorOpen },
  EXIT: { color: "text-muted-foreground border-border bg-muted", icon: DoorClosed },
  ZONE_ENTER: { color: "text-info border-info/30 bg-info/10", icon: LogIn },
  ZONE_EXIT: { color: "text-info border-info/30 bg-info/10", icon: ArrowLeftRight },
  ZONE_DWELL: { color: "text-primary border-primary/30 bg-primary/10", icon: Timer },
  BILLING_QUEUE_JOIN: { color: "text-warning border-warning/30 bg-warning/10", icon: Users2 },
  BILLING_QUEUE_ABANDON: { color: "text-destructive border-destructive/30 bg-destructive/10", icon: UserX },
  REENTRY: { color: "text-accent-foreground border-accent bg-accent", icon: RotateCcw },
};

function EventsPage() {
  const { data: initial } = useQuery({ queryKey: ["events"], queryFn: () => api.getEvents(30) });
  const [events, setEvents] = useState<LiveEvent[]>([]);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (initial) setEvents(initial);
  }, [initial]);

  useEffect(() => {
    if (paused) return;
    return api.subscribeEvents((e) => {
      setEvents((prev) => [e, ...prev].slice(0, 80));
    });
  }, [paused]);

  return (
    <>
      <PageHeader
        title="Live Event Feed"
        subtitle="Streaming events from camera-derived detections."
        actions={
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
              <span className={`size-2 rounded-full ${paused ? "bg-muted-foreground" : "bg-success animate-pulse"}`} />
              {paused ? "Paused" : "Live"}
            </span>
            <button
              onClick={() => setPaused((p) => !p)}
              className="rounded-md border border-border bg-card px-3 py-1.5 text-xs hover:bg-muted transition-colors"
            >
              {paused ? "Resume" : "Pause"}
            </button>
          </div>
        }
      />

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="grid grid-cols-12 px-5 py-3 text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border">
          <div className="col-span-3">Event</div>
          <div className="col-span-2">Visitor</div>
          <div className="col-span-2">Zone</div>
          <div className="col-span-2">Camera</div>
          <div className="col-span-2">Details</div>
          <div className="col-span-1 text-right">Time</div>
        </div>
        <div className="max-h-[70vh] overflow-y-auto divide-y divide-border">
          {events.map((e) => {
            const m = META[e.type];
            const Icon = m.icon;
            return (
              <div
                key={e.id}
                className="grid grid-cols-12 items-center px-5 py-3 text-sm hover:bg-muted/30 transition-colors animate-in fade-in slide-in-from-top-1"
              >
                <div className="col-span-3 flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-medium ${m.color}`}>
                    <Icon className="size-3" />
                    {e.type}
                  </span>
                </div>
                <div className="col-span-2 font-mono text-xs text-muted-foreground">{e.visitorId}</div>
                <div className="col-span-2 text-xs">{e.zone ?? "—"}</div>
                <div className="col-span-2 text-xs flex items-center gap-1">
                  <ShoppingBag className="size-3 text-muted-foreground" />
                  {e.cameraId}
                </div>
                <div className="col-span-2 text-xs text-muted-foreground">
                  {e.dwellSeconds ? `${e.dwellSeconds}s dwell` : "—"}
                </div>
                <div className="col-span-1 text-right text-xs text-muted-foreground">
                  {new Date(e.timestamp).toLocaleTimeString()}
                </div>
              </div>
            );
          })}
          {events.length === 0 && (
            <div className="px-5 py-10 text-center text-sm text-muted-foreground">Waiting for events…</div>
          )}
        </div>
      </div>
    </>
  );
}
