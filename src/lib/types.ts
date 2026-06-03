export type EventType =
  | "ENTRY"
  | "EXIT"
  | "ZONE_ENTER"
  | "ZONE_EXIT"
  | "ZONE_DWELL"
  | "BILLING_QUEUE_JOIN"
  | "BILLING_QUEUE_ABANDON"
  | "REENTRY";

export interface LiveEvent {
  id: string;
  type: EventType;
  zone?: string;
  cameraId: string;
  visitorId: string;
  timestamp: string;
  dwellSeconds?: number;
}

export interface OverviewMetrics {
  totalVisitors: number;
  activeVisitors: number;
  conversionRate: number;
  queueDepth: number;
  avgDwellTime: number;
  revenue: number;
  visitorsDelta: number;
  conversionDelta: number;
  revenueDelta: number;
  trafficSeries: { time: string; visitors: number; conversions: number }[];
}

export interface FunnelStage {
  stage: "Entry" | "Zone Visit" | "Billing Queue" | "Purchase" | "Exit";
  count: number;
}

export interface ZoneStat {
  zone: string;
  visits: number;
  dwellSeconds: number;
}

export type AnomalyKind =
  | "Queue Spike"
  | "Conversion Drop"
  | "Dead Zone"
  | "Stale Feed";

export interface Anomaly {
  id: string;
  kind: AnomalyKind;
  severity: "low" | "medium" | "high";
  zone?: string;
  cameraId?: string;
  message: string;
  detectedAt: string;
}

export interface CameraStatus {
  id: string;
  name: string;
  zone: string;
  health: "online" | "degraded" | "offline";
  fps: number;
  lastEventAt: string;
}
