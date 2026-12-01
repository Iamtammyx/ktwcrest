/**
 * Scene definitions for the hero's InteractiveTechnologyCanvas.
 *
 * Coordinates are normalised (0–1) to the hero "stage" — the region that
 * holds the framed photograph — or, for `space: "card"`, to the photograph
 * itself, so ports stay attached to its edges at every screen size.
 *
 * Technology names come from the `tech` lists of the services in
 * lib/content.ts. They are plain text labels, never logos, so nothing here
 * implies a partnership or endorsement.
 */

export type TechKind =
  | "client" // web or mobile application
  | "gateway" // API gateway
  | "service" // back-end service
  | "database"
  | "queue" // event stream / message bus
  | "etl" // data pipeline
  | "chart" // BI dashboard
  | "neural" // machine-learning model
  | "stage" // CI/CD stage
  | "container" // cloud workload
  | "port"; // connection point on the photograph's frame

export type LabelSide = "below" | "above" | "right" | "left";

export type TechNode = {
  id: string;
  kind: TechKind;
  x: number;
  y: number;
  /** Which rectangle x/y are relative to. Defaults to "stage". */
  space?: "stage" | "card";
  /** 0 = far (barely moves) … 1 = near (moves most with the cursor). */
  depth?: number;
  /** Uppercase label revealed when the cursor comes close. */
  label?: string;
  /** Second, quieter line under the label. */
  detail?: string;
  labelSide?: LabelSide;
  /** Length of a queue bar, as a fraction of the stage width. */
  span?: number;
};

export type EdgeRoute = "straight" | "h" | "v" | "hv" | "vh";

export type TechEdge = {
  from: string;
  to: string;
  /**
   * h: horizontal–vertical–horizontal elbow; v: vertical–horizontal–vertical;
   * hv: horizontal then vertical; vh: vertical then horizontal.
   */
  route?: EdgeRoute;
  dashed?: boolean;
};

export type TechSnippet = {
  id: string;
  lines: string[];
  x: number;
  y: number;
  depth?: number;
  /** Width the code may occupy (stage fraction); it fades out at the end. */
  maxW?: number;
};

/** An ordered path through connected nodes, highlighted as one flow. */
export type TechFlow = {
  id: string;
  nodes: string[];
};

export type TechScene = {
  nodes: TechNode[];
  edges: TechEdge[];
  snippets: TechSnippet[];
  flows: TechFlow[];
  /** Order in which the ambient "autopilot" visits nodes (touch, idle). */
  tour: string[];
};

/**
 * Wide layout (≥1024px). The stage is the right half of the hero; the
 * photograph occupies x 0.30–0.92, y 0.25–0.90 of it (see HomeHero).
 * Three lanes run around the photograph:
 *  - top:    request path — apps → gateway → services → data
 *  - left:   data path — pipeline → warehouse → dashboard / model
 *  - bottom: delivery path — build → test → deploy → cloud
 */
export const wideScene: TechScene = {
  nodes: [
    // Request path
    { id: "web", kind: "client", x: 0.07, y: 0.1, depth: 0.9, label: "Web & mobile apps", detail: "React · Flutter" },
    { id: "gateway", kind: "gateway", x: 0.25, y: 0.1, depth: 0.75, label: "API gateway", detail: "REST · GraphQL" },
    { id: "crm", kind: "service", x: 0.43, y: 0.055, depth: 0.55, label: "CRM sync", detail: "Node.js service", labelSide: "right" },
    { id: "orders", kind: "service", x: 0.43, y: 0.165, depth: 1, label: "Orders", detail: "Node.js service", labelSide: "right" },
    { id: "customers", kind: "database", x: 0.71, y: 0.055, depth: 0.7, label: "Customer data", detail: "PostgreSQL", labelSide: "right" },
    { id: "events", kind: "queue", x: 0.74, y: 0.165, span: 0.2, depth: 0.85, label: "Event stream", detail: "Kafka · RabbitMQ", labelSide: "above" },
    { id: "port-top", kind: "port", space: "card", x: 0.7, y: 0 },

    // Data path
    { id: "pipeline", kind: "etl", x: 0.125, y: 0.34, depth: 0.8, label: "Data pipeline", detail: "Extract · transform · load", labelSide: "right" },
    { id: "warehouse", kind: "database", x: 0.125, y: 0.49, depth: 0.95, label: "Data warehouse", detail: "Snowflake · BigQuery", labelSide: "right" },
    { id: "dashboard", kind: "chart", x: 0.13, y: 0.655, depth: 1, label: "BI dashboard", detail: "Power BI · Looker", labelSide: "above" },
    { id: "model", kind: "neural", x: 0.13, y: 0.85, depth: 0.7, label: "Forecast model", detail: "Machine learning", labelSide: "above" },
    { id: "port-left", kind: "port", space: "card", x: 0, y: 0.6 },

    // Delivery path
    { id: "build", kind: "stage", x: 0.37, y: 0.955, depth: 0.6, label: "Build", labelSide: "below" },
    { id: "test", kind: "stage", x: 0.5, y: 0.955, depth: 0.6, label: "Test", labelSide: "below" },
    { id: "deploy", kind: "stage", x: 0.63, y: 0.955, depth: 0.6, label: "Deploy", labelSide: "below" },
    { id: "cloud", kind: "container", x: 0.79, y: 0.955, depth: 0.75, label: "Cloud workloads", detail: "AWS · Azure · Google Cloud", labelSide: "left" },
    { id: "port-bottom", kind: "port", space: "card", x: 0.85, y: 1 },
  ],
  edges: [
    { from: "web", to: "gateway" },
    { from: "gateway", to: "crm", route: "h" },
    { from: "gateway", to: "orders", route: "h" },
    { from: "crm", to: "customers" },
    { from: "orders", to: "events" },
    { from: "events", to: "port-top", route: "straight" },
    { from: "gateway", to: "pipeline", route: "vh", dashed: true },
    { from: "pipeline", to: "warehouse", route: "straight" },
    { from: "warehouse", to: "dashboard", route: "straight" },
    { from: "dashboard", to: "model", route: "straight" },
    { from: "dashboard", to: "port-left", route: "hv" },
    { from: "build", to: "test" },
    { from: "test", to: "deploy" },
    { from: "deploy", to: "cloud" },
    { from: "cloud", to: "port-bottom", route: "hv" },
  ],
  snippets: [
    {
      id: "sql",
      lines: ["SELECT region, SUM(revenue)", "FROM orders GROUP BY region;"],
      x: 0.005,
      y: 0.2,
      maxW: 0.225,
      depth: 0.25,
    },
    {
      id: "event",
      lines: ['on("order.created", invoice.raise);', "await ledger.post(order.total);"],
      x: 0.33,
      y: 0.2,
      maxW: 0.36,
      depth: 0.3,
    },
    {
      id: "api",
      lines: ["const customer = await api.get(id);", "await crm.upsert(customer);"],
      x: 0.005,
      y: 0.93,
      maxW: 0.3,
      depth: 0.2,
    },
  ],
  flows: [
    { id: "request", nodes: ["web", "gateway", "crm", "customers"] },
    { id: "orders", nodes: ["web", "gateway", "orders", "events", "port-top"] },
    { id: "insight", nodes: ["gateway", "pipeline", "warehouse", "dashboard", "port-left"] },
    { id: "forecast", nodes: ["pipeline", "warehouse", "dashboard", "model"] },
    { id: "delivery", nodes: ["build", "test", "deploy", "cloud", "port-bottom"] },
  ],
  tour: ["web", "gateway", "orders", "events", "pipeline", "warehouse", "dashboard", "model", "build", "deploy", "cloud", "crm", "customers"],
};

/**
 * Compact layout (<1024px). The stage sits under the hero text; the
 * photograph fills its lower part, leaving one lane above it.
 */
export const compactScene: TechScene = {
  nodes: [
    { id: "web", kind: "client", x: 0.08, y: 0.1, depth: 0.9, label: "Apps", labelSide: "below" },
    { id: "gateway", kind: "gateway", x: 0.29, y: 0.1, depth: 0.7, label: "API gateway", labelSide: "below" },
    { id: "service", kind: "service", x: 0.5, y: 0.1, depth: 1, label: "Node.js service", labelSide: "below" },
    { id: "events", kind: "queue", x: 0.73, y: 0.1, span: 0.16, depth: 0.8, label: "Events", labelSide: "below" },
    { id: "data", kind: "database", x: 0.93, y: 0.1, depth: 0.6, label: "Data", labelSide: "below" },
    { id: "port-top", kind: "port", space: "card", x: 0.5, y: 0 },
  ],
  edges: [
    { from: "web", to: "gateway" },
    { from: "gateway", to: "service" },
    { from: "service", to: "events" },
    { from: "events", to: "data" },
    { from: "service", to: "port-top", route: "straight" },
  ],
  snippets: [],
  flows: [
    { id: "request", nodes: ["web", "gateway", "service", "events", "data"] },
    { id: "release", nodes: ["gateway", "service", "port-top"] },
  ],
  tour: ["web", "gateway", "service", "events", "data", "service"],
};
