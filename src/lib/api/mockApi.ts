import type {
  Anomaly,
  CameraStatus,
  EventType,
  FunnelStage,
  LiveEvent,
  OverviewMetrics,
  ZoneStat,
} from "@/lib/types";

const ZONES = ["Skincare", "Makeup", "Fragrance", "Haircare", "Wellness", "Billing"];
const CAMERAS = ["CAM-01", "CAM-02", "CAM-03", "CAM-04", "CAM-05"];
const EVENT_TYPES: EventType[] = [
  "ENTRY",
  "EXIT",
  "ZONE_ENTER",
  "ZONE_EXIT",
  "ZONE_DWELL",
  "BILLING_QUEUE_JOIN",
  "BILLING_QUEUE_ABANDON",
  "REENTRY",
];

const rand = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;
const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

// Simulated API latency
const delay = <T,>(data: T, ms = 250): Promise<T> =>
  new Promise((res) => setTimeout(() => res(data), ms));

export const api = {
  async getOverview(): Promise<OverviewMetrics> {
    const series = Array.from({ length: 24 }, (_, i) => ({
      time: `${i.toString().padStart(2, "0")}:00`,
      visitors: rand(40, 320),
      conversions: rand(5, 90),
    }));
    return delay({
      totalVisitors: 12847,
      activeVisitors: 234,
      conversionRate: 28.4,
      queueDepth: 7,
      avgDwellTime: 412,
      revenue: 184320,
      visitorsDelta: 12.3,
      conversionDelta: -2.1,
      revenueDelta: 8.7,
      trafficSeries: series,
    });
  },

  async getFunnel(): Promise<FunnelStage[]> {
    return delay([
      { stage: "Entry", count: 12847 },
      { stage: "Zone Visit", count: 10234 },
      { stage: "Billing Queue", count: 4821 },
      { stage: "Purchase", count: 3650 },
      { stage: "Exit", count: 12690 },
    ]);
  },

  async getZones(): Promise<ZoneStat[]> {
    return delay(
      ZONES.map((zone) => ({
        zone,
        visits: rand(200, 2400),
        dwellSeconds: rand(60, 720),
      })),
    );
  },

  async getAnomalies(): Promise<Anomaly[]> {
    const kinds = ["Queue Spike", "Conversion Drop", "Dead Zone", "Stale Feed"] as const;
    return delay(
      Array.from({ length: 8 }, (_, i) => {
        const kind = kinds[i % kinds.length];
        return {
          id: `ANM-${1000 + i}`,
          kind,
          severity: pick(["low", "medium", "high"] as const),
          zone: pick(ZONES),
          cameraId: pick(CAMERAS),
          message:
            kind === "Queue Spike"
              ? "Billing queue exceeded threshold of 10 visitors"
              : kind === "Conversion Drop"
                ? "Zone conversion fell below 15% baseline"
                : kind === "Dead Zone"
                  ? "No detections recorded for 12+ minutes"
                  : "Camera feed has not refreshed in 45s",
          detectedAt: new Date(Date.now() - rand(1, 3600) * 1000).toISOString(),
        };
      }),
    );
  },

  async getCameras(): Promise<CameraStatus[]> {
    return delay(
      CAMERAS.map((id, idx) => ({
        id,
        name: `Camera ${idx + 1}`,
        zone: ZONES[idx % ZONES.length],
        health: idx === 3 ? "degraded" : idx === 4 ? "offline" : "online",
        fps: idx === 4 ? 0 : rand(22, 30),
        lastEventAt: new Date(Date.now() - rand(2, 300) * 1000).toISOString(),
      })),
    );
  },

  async getEvents(limit = 40): Promise<LiveEvent[]> {
    return delay(
      Array.from({ length: limit }, (_, i) => {
        const type = pick(EVENT_TYPES);
        return {
          id: `EVT-${Date.now()}-${i}`,
          type,
          zone: type.includes("ZONE") || type.includes("BILLING") ? pick(ZONES) : undefined,
          cameraId: pick(CAMERAS),
          visitorId: `V-${rand(10000, 99999)}`,
          timestamp: new Date(Date.now() - i * rand(1000, 8000)).toISOString(),
          dwellSeconds: type === "ZONE_DWELL" ? rand(15, 600) : undefined,
        };
      }),
    );
  },

  // Streaming helper for live feed
  subscribeEvents(onEvent: (e: LiveEvent) => void): () => void {
    const interval = setInterval(() => {
      const type = pick(EVENT_TYPES);
      onEvent({
        id: `EVT-${Date.now()}-${Math.random()}`,
        type,
        zone: type.includes("ZONE") || type.includes("BILLING") ? pick(ZONES) : undefined,
        cameraId: pick(CAMERAS),
        visitorId: `V-${rand(10000, 99999)}`,
        timestamp: new Date().toISOString(),
        dwellSeconds: type === "ZONE_DWELL" ? rand(15, 600) : undefined,
      });
    }, 2500);
    return () => clearInterval(interval);
  },
};
