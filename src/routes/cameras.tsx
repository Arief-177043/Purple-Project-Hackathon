import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Camera, CircleDot, Signal, Video } from "lucide-react";

import { api } from "@/lib/api/mockApi";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/cameras")({
  head: () => ({
    meta: [
      { title: "Camera Monitoring — Purplle SI" },
      { name: "description", content: "Live CCTV camera health and stream monitoring." },
    ],
  }),
  component: CamerasPage,
});

const healthMap = {
  online: { dot: "bg-success", text: "text-success", label: "Online" },
  degraded: { dot: "bg-warning", text: "text-warning", label: "Degraded" },
  offline: { dot: "bg-destructive", text: "text-destructive", label: "Offline" },
} as const;

function CamerasPage() {
  const { data } = useQuery({ queryKey: ["cameras"], queryFn: () => api.getCameras(), refetchInterval: 8000 });

  return (
    <>
      <PageHeader title="Camera Monitoring" subtitle="Live health for 5 CCTV cameras across the store." />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {data?.map((cam) => {
          const h = healthMap[cam.health];
          return (
            <div key={cam.id} className="rounded-xl border border-border bg-card overflow-hidden">
              {/* Stream placeholder */}
              <div className="relative aspect-video bg-gradient-to-br from-muted to-background overflow-hidden">
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, transparent 0 3px, rgba(255,255,255,0.04) 3px 4px)",
                  }}
                />
                <div className="absolute inset-0 grid place-items-center">
                  {cam.health === "offline" ? (
                    <div className="text-center">
                      <Video className="size-10 mx-auto text-destructive/70" />
                      <div className="mt-2 text-xs text-destructive">NO SIGNAL</div>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Camera className="size-10 mx-auto text-muted-foreground/50" />
                      <div className="mt-2 text-[10px] uppercase tracking-widest text-muted-foreground">
                        Live Stream
                      </div>
                    </div>
                  )}
                </div>
                <div className="absolute top-2 left-2 flex items-center gap-1.5 rounded bg-background/70 backdrop-blur px-2 py-1 text-[10px]">
                  <CircleDot className={`size-3 ${h.text}`} />
                  <span className="uppercase tracking-wider">{cam.id}</span>
                </div>
                <div className="absolute top-2 right-2 rounded bg-background/70 backdrop-blur px-2 py-1 text-[10px] text-muted-foreground">
                  {cam.fps} fps
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-sm">{cam.name}</div>
                    <div className="text-xs text-muted-foreground">Zone: {cam.zone}</div>
                  </div>
                  <div className={`inline-flex items-center gap-1.5 text-xs ${h.text}`}>
                    <span className={`size-2 rounded-full ${h.dot} animate-pulse`} />
                    {h.label}
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-border flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Signal className="size-3" />
                    Last event
                  </span>
                  <span>{new Date(cam.lastEventAt).toLocaleTimeString()}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
