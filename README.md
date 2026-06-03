# Purplle Tech Challenge 2026 — Store Intelligence System

A production-grade, full-stack dashboard for real-time store analytics built with **React 19**, **TanStack Start**, **TypeScript**, **Tailwind CSS**, **Recharts**, and **Lovable Cloud (Supabase)**.

---

## Features

| Module | Description |
|--------|-------------|
| **Overview Dashboard** | Total & active visitors, conversion rate, queue depth, average dwell time, revenue metrics with trend charts |
| **Funnel Analytics** | Multi-stage funnel (Entry → Zone Visit → Billing Queue → Purchase → Exit) with drop-off visualization |
| **Heatmap Analytics** | Zone-wise dwell time & visit frequency heatmaps |
| **Camera Network** | Live camera status, health (online/degraded/offline), FPS, last event timestamp, stream placeholders |
| **Live Event Feed** | Real-time feed of visitor events: ENTRY, EXIT, ZONE_ENTER, ZONE_EXIT, ZONE_DWELL, BILLING_QUEUE_JOIN, BILLING_QUEUE_ABANDON, REENTRY |
| **Anomaly Detection** | Queue spikes, conversion drops, dead zones, stale feed alerts |
| **Authentication** | Email/password + Google OAuth sign-in & sign-up |
| **Dark Theme** | Professional dark UI with semantic design tokens |
| **Responsive** | Sidebar navigation adapts to mobile & desktop |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [TanStack Start](https://tanstack.com/start) (React 19 + Vite 7 + SSR/SSG) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 + shadcn/ui primitives |
| Charts | Recharts |
| Backend | Lovable Cloud (Supabase) — Postgres, Auth, Storage, Realtime |
| Server Functions | TanStack `createServerFn` |
| Icons | Lucide React |
| Forms & Validation | React Hook Form + Zod |

---

## Project Structure

```
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── AppSidebar.tsx      # Navigation sidebar
│   │   ├── PageHeader.tsx      # Page title + breadcrumbs
│   │   └── StatCard.tsx        # Metric summary cards
│   ├── integrations/
│   │   └── supabase/        # Supabase clients (auto-generated)
│   │       ├── client.ts
│   │       ├── client.server.ts
│   │       ├── auth-middleware.ts
│   │       └── types.ts
│   ├── lib/
│   │   ├── api/
│   │   │   └── mockApi.ts   # Mock API service (real backend ready)
│   │   ├── utils.ts         # cn() and helpers
│   │   └── types.ts         # Shared TypeScript types
│   ├── routes/              # File-based TanStack routes
│   │   ├── __root.tsx       # Root layout (sidebar + providers)
│   │   ├── index.tsx        # Overview Dashboard
│   │   ├── funnel.tsx       # Funnel Analytics
│   │   ├── heatmap.tsx      # Heatmap Analytics
│   │   ├── cameras.tsx      # Camera Network
│   │   ├── events.tsx       # Live Event Feed
│   │   └── anomalies.tsx    # Anomaly Detection
│   ├── styles.css           # Global styles + design tokens
│   └── router.tsx           # Router configuration
├── supabase/
│   ├── config.toml          # Supabase project config
│   └── migrations/          # Database migrations
├── .env                     # Environment variables (auto-generated)
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ (or [Bun](https://bun.sh/))

### 1. Install Dependencies

```bash
# Using npm (recommended if Bun is not installed)
npm install

# Or using Bun
bun install
```

### 2. Start Development Server

```bash
# Using npm
npm run dev

# Or using Bun
bun run dev
```

The app will open at **http://localhost:3000** (or the next available port).

### 3. Build for Production

```bash
npm run build
# or
bun run build
```

### 4. Preview Production Build

```bash
npm run preview
# or
bun run preview
```

---

## Available Scripts

| Script | Description |
|--------|-------------|
| `dev` | Start Vite dev server with HMR |
| `build` | Build for production |
| `build:dev` | Build in development mode |
| `preview` | Preview the production build locally |
| `lint` | Run ESLint |
| `format` | Format code with Prettier |

---

## API Architecture

### Mock API (`src/lib/api/mockApi.ts`)

The frontend ships with a fully wired **mock API layer** that simulates backend responses. This lets you explore all pages immediately without a live backend.

### Real Backend (Lovable Cloud / Supabase)

To switch from mock to real data:

1. **Database** — Run migrations to create tables (`events`, `cameras`, `zones`, `anomalies`, etc.)
2. **Auth** — Sign up / log in via email/password or Google OAuth
3. **Server Functions** — Replace mock calls with `createServerFn` handlers that query Supabase
4. **Realtime** — Subscribe to Postgres changes for the live event feed

> **Note:** Lovable Cloud is already connected. Environment variables are auto-managed in `.env`.

---

## Key Type Definitions

```typescript
// Event types tracked in the system
type EventType =
  | "ENTRY"
  | "EXIT"
  | "ZONE_ENTER"
  | "ZONE_EXIT"
  | "ZONE_DWELL"
  | "BILLING_QUEUE_JOIN"
  | "BILLING_QUEUE_ABANDON"
  | "REENTRY";

// Core dashboard metrics
interface OverviewMetrics {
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
```

Full types are in [`src/lib/types.ts`](src/lib/types.ts).

---

## Design System

- **Theme:** Dark mode with semantic CSS tokens (`--background`, `--foreground`, `--primary`, `--muted`, `--accent`, etc.)
- **Tokens:** Defined in `src/styles.css` using `oklch()` for perceptually uniform colors
- **Components:** Built on Radix UI primitives via shadcn/ui
- **Icons:** Lucide React

---

## Roadmap / Extending

| Feature | How to Add |
|---------|-----------|
| Realtime event stream | Enable Supabase Realtime on the `events` table |
| Camera ingestion endpoint | Create a `POST /api/public/ingest` server route |
| Alert notifications | Add a `notifications` table + toast UI |
| Export reports | Add a server function to generate CSV/PDF |
| Role-based access | Create `user_roles` table + RLS policies |

---

## License

Private — Purplle Tech Challenge 2026
