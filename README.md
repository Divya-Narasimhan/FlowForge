
# FlowForge — Interactive Network Routing, Simulation & Resilience Platform

**FlowForge** is a university-level computer networks educational platform that combines the aesthetic precision of a modern Network Operations Center (NOC) with the mathematical interactivity of an algorithmic network simulation engine.

Designed for Information Technology and Computer Science Computer Networks courses, FlowForge allows students and faculty to model network topologies, trace packet routes, visualize shortest-path graph algorithms (Dijkstra and BFS), inject link and router failures, observe autonomous route reconvergence, and analyze telemetry performance metrics.

---



## 🛠️ Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (Strict type checking)
- **Styling:** Tailwind CSS with custom Dark Nebula design tokens
- **Graph Visualization:** `@xyflow/react` (XYFlow / React Flow)
- **Telemetry Charts:** Recharts (Area, Bar, Line, Pie/Donut)
- **Icons:** Lucide React
- **Server Routes:** Next.js Route Handlers (`/api/diagnostics`) with native Node.js `dns/promises`

---

## 🚀 Key Modules & Architecture

### 1. Overview Operations Center (`/`)
- **Live Summary Metrics:** Total Network Nodes with breakdown (Routers, Switches, Servers, Hosts), Active vs. Severed Links, Packets Delivered with success rate %, and Network Availability calculated directly from graph state.
- **Interactive Workspace Preview:** Embedded deep ocean canvas with node dragging, edge inspection, and active path highlights.
- **Live Audit Stream:** Chronological event log tracking all topology edits, Dijkstra executions, and failover triggers.
- **Telemetry Preview:** Real-time Recharts performance curves.

### 2. Network Topology Studio (`/topology`)
- **Node Types:** Router, Switch, Server, and Host Workstation.
- **Interactive Graphing:**
  - Drag-and-drop node placement.
  - Interactive link drawing between terminal handles.
  - Duplex link metrics with configurable weights (OSPF cost) and simulated propagation delay (ms).
  - Node Inspector for renaming, IP assignment, type changes, and manual failure toggles.
  - Link Inspector for link cost updates and severance simulation.
  - Sample Topology Presets (Campus Enterprise Backbone, Metro Ring, Full Mesh Grid).
  - Full JSON Export and Import for saving custom topologies.

### 3. Algorithmic Route Simulator (`/simulator`)
- **Dijkstra's Shortest Path Algorithm:** Pure, unit-tested implementation on an adjacency list representation with non-negative edge weights.
- **Breadth-First Search (BFS):** Unweighted minimum-hop alternative algorithm for educational comparison.
- **Packet Animation Engine:** Real-time animated cyan packet traveling hop-by-hop along the calculated shortest route.
- **Step-by-Step Educational Trace:** Inspect tentative distances table, visited sets, and exact edge relaxation steps during algorithm execution.

### 4. Failure Lab & Resilience Simulation (`/failure-lab`)
- **Curated Failure Scenarios:**
  - *Primary Core Trunk Severed:* Traffic automatically detours through Standby Core Router Beta.
  - *Core Router Alpha Crash:* Simulates catastrophic router failure; all incident links drop and failover takes over.
  - *Data Center Border Downlink Down:* Reroutes through distribution interconnects.
  - *Complete Dual Core Partition:* Demonstrates network partition and unreachability detection.
- **Resilience Metrics Matrix:** Direct before-and-after comparison of metric cost penalties, latency deltas, and partition statuses.
- **Emergency One-Click Restoration:** Instantly restores all components to 100% operational state.

### 5. Telemetry & Analytics Dashboard (`/analytics`)
- **Data-Driven Visualizations:**
  - Route Metric Cost Area Chart across simulation runs.
  - Hop Count Bar Chart across test runs.
  - Simulated Latency Line Chart.
  - Packet Delivery Success vs. Failure Donut Chart.
- **Telemetry History Table:** Detailed log of all runs with timestamps, hops, path sequences, and delivery outcomes.
- **Data Management:** Ability to reset telemetry records.

### 6. Live Network Diagnostics (`/diagnostics`)
- **Real Server-Side Diagnostics:** Uses Node.js `dns/promises` and `fetch` to perform authentic internet checks:
  - IPv4 (`A`) and IPv6 (`AAAA`) record lookups.
  - Mail Exchangers (`MX`) and Name Servers (`NS`).
  - Real HTTP round-trip timing and status verification.
- **Clear Demarcation:** Distinctly explains the difference between real physical internet telemetry and theoretical graph simulation models.

### 7. Engineering Documentation (`/documentation`)
- Formal mathematical definitions of Dijkstra's theorem and edge relaxation.
- Pseudo-code and walkthrough of sample campus paths.
- Theoretical explanation of OSPF LSA flood analogy.
- Academic scope, assumptions, and system boundaries.

---

## 🏃‍♂️ Getting Started & Running FlowForge

### Prerequisites
- Node.js (v18+ or v20+)
- npm (v9+)

### Installation

```bash
# Navigate to the project root
cd "cn project"

# Install dependencies (already installed in workspace)
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your web browser.

### Running the Algorithm Unit Tests

FlowForge includes a dedicated verification test suite for Dijkstra and BFS routing:

```bash
npx tsx tests/routing.test.ts
```

### Building for Production

```bash
npm run build
npm run start
```

