import type {
  EdgeRoute,
  LabelSide,
  TechEdge,
  TechFlow,
  TechNode,
  TechScene,
  TechSnippet,
} from "./scene";

/**
 * Rendering engine for the hero's technology canvas.
 *
 * One <canvas> and one requestAnimationFrame loop; no React state is touched
 * per frame. The loop pauses when the hero is off-screen or the tab is
 * hidden, runs at 30fps on touch devices, and is replaced by on-demand
 * static frames when the visitor prefers reduced motion.
 *
 * The page supplies the layout through data attributes inside the root:
 *   [data-tech-stage]  the region the scene is laid out in
 *   [data-tech-card]   the framed photograph (moved for depth, ports attach)
 *   [data-tech-clear]  the hero text: elements fade out behind it
 */

export type TechCanvasScenes = { wide: TechScene; compact: TechScene };

type RGB = [number, number, number];
type Rect = { x: number; y: number; w: number; h: number };
type Pt = { x: number; y: number };

type Palette = {
  dark: boolean;
  bg: RGB;
  wire: RGB;
  glyph: RGB;
  strong: RGB;
  text: RGB;
  accent: RGB;
  mark: RGB;
  wireAlpha: number;
  glyphAlpha: number;
  snippetAlpha: number;
  gridAlpha: number;
  spotAlpha: number;
  glow: number;
};

type NodeState = {
  def: TechNode;
  x: number;
  y: number;
  energy: number;
  morph: number;
  phase: number;
  speed: number;
  order: number;
};

type EdgeState = {
  def: TechEdge;
  a: NodeState;
  b: NodeState;
  pts: Pt[];
  len: number;
  hl: number;
  order: number;
  flows: FlowState[];
};

type SnippetState = {
  def: TechSnippet;
  x: number;
  y: number;
  w: number;
  h: number;
  energy: number;
  phase: number;
  order: number;
  chars: number;
};

type FlowState = {
  def: TechFlow;
  active: number;
  nodes: NodeState[];
  legs: { edge: EdgeState; reverse: boolean }[];
};

type Packet = { flow: FlowState; s: number; speed: number };

const MONO =
  'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace';
const GRID = 22; // must match the CSS dot grid on the stage
const FEATHER = 64; // px over which elements fade back in beside the text
const REACH = 160; // cursor influence radius, px
const KEYWORDS = new Set([
  "SELECT",
  "FROM",
  "GROUP",
  "BY",
  "SUM",
  "export",
  "async",
  "function",
  "return",
  "await",
  "on",
  "const",
]);

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const smoothstep = (e0: number, e1: number, v: number) => {
  const t = clamp((v - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
const rgba = (c: RGB, a: number) =>
  `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${clamp(a).toFixed(3)})`;

function parseColor(value: string, fallback: RGB): RGB {
  const v = value.trim();
  const hex = v.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    const h = hex[1].length === 3 ? hex[1].replace(/./g, "$&$&") : hex[1];
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
  }
  const rgb = v.match(/rgba?\(([^)]+)\)/);
  if (rgb) {
    const [r, g, b] = rgb[1].split(/[\s,/]+/).map(Number);
    if ([r, g, b].every(Number.isFinite)) return [r, g, b];
  }
  return fallback;
}

function polylineLength(pts: Pt[]) {
  let len = 0;
  for (let i = 1; i < pts.length; i++)
    len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  return len;
}

/** Point at distance s along a polyline. */
function pointAt(pts: Pt[], s: number): Pt {
  for (let i = 1; i < pts.length; i++) {
    const seg = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    if (s <= seg || i === pts.length - 1) {
      const t = seg ? clamp(s / seg) : 0;
      return {
        x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * t,
        y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * t,
      };
    }
    s -= seg;
  }
  return pts[pts.length - 1];
}

function route(a: Pt, b: Pt, kind: EdgeRoute = "h"): Pt[] {
  if (kind === "straight" || Math.abs(a.y - b.y) < 1.5 || Math.abs(a.x - b.x) < 1.5)
    return [a, b];
  if (kind === "hv") return [a, { x: b.x, y: a.y }, b];
  if (kind === "vh") return [a, { x: a.x, y: b.y }, b];
  if (kind === "v") {
    const my = (a.y + b.y) / 2;
    return [a, { x: a.x, y: my }, { x: b.x, y: my }, b];
  }
  const mx = (a.x + b.x) / 2;
  return [a, { x: mx, y: a.y }, { x: mx, y: b.y }, b];
}

/** Half-extents of each glyph, used for label placement and hit areas. */
function glyphSize(n: TechNode, stageW: number): { hw: number; hh: number } {
  switch (n.kind) {
    case "client":
      return { hw: 13, hh: 9 };
    case "chart":
      return { hw: 30, hh: 19 };
    case "neural":
      return { hw: 19, hh: 16 };
    case "queue":
      return { hw: ((n.span ?? 0.18) * stageW) / 2, hh: 4 };
    case "etl":
      return { hw: 13, hh: 6 };
    case "database":
      return { hw: 7.5, hh: 9 };
    case "stage":
      return { hw: 4.5, hh: 4.5 };
    case "port":
      return { hw: 3.5, hh: 3.5 };
    default:
      return { hw: 8.5, hh: 8.5 };
  }
}

export function createTechEngine(
  canvas: HTMLCanvasElement,
  root: HTMLElement,
  scenes: TechCanvasScenes,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { destroy() {} };
  const c = ctx;

  const stageEl = root.querySelector<HTMLElement>("[data-tech-stage]");
  const cardEl = root.querySelector<HTMLElement>("[data-tech-card]");
  const clearEl = root.querySelector<HTMLElement>("[data-tech-clear]");

  const mqWide = window.matchMedia("(min-width: 1024px)");
  const mqFine = window.matchMedia("(hover: hover) and (pointer: fine)");
  const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  let W = 0;
  let H = 0;
  let dpr = 1;
  let stage: Rect = { x: 0, y: 0, w: 0, h: 0 };
  let card: Rect | null = null;
  let clear: Rect | null = null;
  let wide = mqWide.matches;
  let fine = mqFine.matches;
  let motion = !mqReduce.matches;
  let palette = readPalette();
  let fonts = readFonts();

  let nodes: NodeState[] = [];
  let byId = new Map<string, NodeState>();
  let edges: EdgeState[] = [];
  let snippets: SnippetState[] = [];
  let flows: FlowState[] = [];
  let tour: NodeState[] = [];
  const packets: Packet[] = [];

  // Time and animation state
  let raf = 0;
  let last = 0;
  let t = 0;
  let frameCount = 0;
  let introStart = -1;
  let introDone = false;
  let visible = false;
  let rootTop = 0;
  let nextAmbient = 2.5;
  let nextFlowPacket = 0;
  let tourIndex = 0;
  let tourNext = 0;

  // Cursor: raw input, spring-smoothed position, parallax vector
  const pointer = { x: 0, y: 0, seen: false, lastMove: -1e9 };
  const cur = { x: 0, y: 0, vx: 0, vy: 0, presence: 0, auto: false, placed: false };
  const pv = { x: 0, y: 0 };
  const cardShift = { x: 0, y: 0 };
  const applied = { x: 0, y: 0 };

  buildScene();
  measure();

  // ---------------------------------------------------------------- setup

  function readPalette(): Palette {
    const s = getComputedStyle(root);
    const v = (name: string, fb: RGB) =>
      parseColor(s.getPropertyValue(name), fb);
    const dark = document.documentElement.dataset.theme === "dark";
    return {
      dark,
      bg: v("--color-white", [255, 255, 255]),
      wire: v("--color-line", [213, 216, 213]),
      glyph: v(dark ? "--color-ink-soft" : "--color-navy-900", [23, 43, 58]),
      strong: v("--color-navy-900", [23, 43, 58]),
      text: v("--color-ink-soft", [84, 92, 97]),
      accent: v("--color-teal-700", [49, 91, 104]),
      mark: v("--color-bronze", [177, 138, 88]),
      wireAlpha: dark ? 0.95 : 1,
      glyphAlpha: dark ? 0.62 : 0.5,
      snippetAlpha: dark ? 0.34 : 0.42,
      gridAlpha: dark ? 0.5 : 0.55,
      spotAlpha: dark ? 0.11 : 0.06,
      glow: dark ? 1 : 0,
    };
  }

  function readFonts() {
    const s = getComputedStyle(document.documentElement);
    const body = s.getPropertyValue("--font-body").trim() || "system-ui";
    return {
      label: `600 9px ${MONO}`,
      detail: `400 10.5px ${body}, system-ui, sans-serif`,
      code: `400 10.5px ${MONO}`,
    };
  }

  function buildScene() {
    const scene = wide ? scenes.wide : scenes.compact;
    nodes = scene.nodes.map((def, i) => ({
      def,
      x: 0,
      y: 0,
      energy: 0,
      morph: 0,
      phase: i * 1.7,
      speed: (2 * Math.PI) / (9 + ((i * 3.3) % 7)),
      order: clamp(def.space === "card" ? 0.85 : def.x * 0.6 + def.y * 0.4),
    }));
    byId = new Map(nodes.map((n) => [n.def.id, n]));
    edges = scene.edges.flatMap((def) => {
      const a = byId.get(def.from);
      const b = byId.get(def.to);
      if (!a || !b) return [];
      return [
        { def, a, b, pts: [], len: 0, hl: 0, order: Math.min(a.order, b.order), flows: [] },
      ];
    });
    snippets = scene.snippets.map((def, i) => ({
      def,
      x: 0,
      y: 0,
      w: 0,
      h: 0,
      energy: 0,
      phase: i * 2.3 + 0.7,
      order: clamp(def.x * 0.6 + def.y * 0.4 + 0.15),
      chars: def.lines.reduce((sum, l) => sum + l.length, 0),
    }));
    flows = scene.flows.map((def) => {
      const flowNodes = def.nodes.flatMap((id) => byId.get(id) ?? []);
      const legs: FlowState["legs"] = [];
      for (let i = 1; i < def.nodes.length; i++) {
        const from = def.nodes[i - 1];
        const to = def.nodes[i];
        const edge = edges.find(
          (e) =>
            (e.def.from === from && e.def.to === to) ||
            (e.def.from === to && e.def.to === from),
        );
        if (edge) legs.push({ edge, reverse: edge.def.from !== from });
      }
      return { def, active: 0, nodes: flowNodes, legs };
    });
    for (const f of flows) for (const leg of f.legs) leg.edge.flows.push(f);
    tour = scene.tour.flatMap((id) => byId.get(id) ?? []);
    packets.length = 0;
  }

  function relRect(el: Element | null, rootRect: DOMRect): Rect | null {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.left - rootRect.left, y: r.top - rootRect.top, w: r.width, h: r.height };
  }

  function measure() {
    const rootRect = root.getBoundingClientRect();
    W = root.clientWidth;
    H = root.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, fine ? 2 : 1.5);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    stage = relRect(stageEl, rootRect) ?? { x: W / 2, y: 0, w: W / 2, h: H };
    const cr = relRect(cardEl, rootRect);
    // Measure the card where it sits in the layout, without our offset.
    card = cr && { ...cr, x: cr.x - applied.x, y: cr.y - applied.y };
    clear = relRect(clearEl, rootRect);
    c.font = fonts.code;
    for (const s of snippets) {
      const natural = Math.max(...s.def.lines.map((l) => c.measureText(l).width));
      s.w = s.def.maxW ? Math.min(natural, s.def.maxW * stage.w) : natural;
      s.h = s.def.lines.length * 15;
    }
    update(0, performance.now());
    draw();
  }

  // ------------------------------------------------------------- per frame

  function maskAt(x: number, y: number) {
    if (!clear) return 1;
    const dx = Math.max(clear.x - x, 0, x - (clear.x + clear.w));
    const dy = Math.max(clear.y - y, 0, y - (clear.y + clear.h));
    return 0.08 + 0.92 * smoothstep(0, FEATHER, Math.hypot(dx, dy));
  }

  function introAt(order: number) {
    if (introDone || !motion) return 1;
    if (introStart < 0) return 0;
    return easeOut((t - introStart - order * 0.9) / 0.9);
  }

  function place(n: NodeState) {
    const d = n.def;
    if (d.space === "card" && card) {
      n.x = card.x + d.x * card.w + cardShift.x;
      n.y = card.y + d.y * card.h + cardShift.y;
      return;
    }
    const depth = d.depth ?? 0.5;
    let x = stage.x + d.x * stage.w;
    let y = stage.y + d.y * stage.h;
    if (motion) {
      const amp = 1.2 + depth * 2.3;
      x += Math.sin(t * n.speed + n.phase) * amp;
      y += Math.cos(t * n.speed * 0.8 + n.phase) * amp;
      x -= pv.x * (2 + depth * 7);
      y -= pv.y * (1.5 + depth * 5);
      y += -rootTop * (1 - depth) * 0.08;
    }
    n.x = x;
    n.y = y;
  }

  /** Where an edge meets a node: the nearest point along a queue's bar. */
  function anchor(n: NodeState, other: NodeState): Pt {
    if (n.def.kind !== "queue") return { x: n.x, y: n.y };
    const half = ((n.def.span ?? 0.18) * stage.w) / 2 - 6;
    return { x: clamp(other.x, n.x - half, n.x + half), y: n.y };
  }

  function update(dt: number, now: number) {
    const rootRect = root.getBoundingClientRect();
    rootTop = rootRect.top;

    // Pointer target, or the ambient autopilot on touch / when idle.
    const px = pointer.x - rootRect.left;
    const py = pointer.y - rootRect.top;
    const inside =
      pointer.seen && px > -60 && py > -60 && px < W + 60 && py < H + 60;
    const recent = now - pointer.lastMove < 2500;
    let tx = cur.x;
    let ty = cur.y;
    let driving = false;
    if (fine && inside && (recent || cur.presence > 0)) {
      tx = px;
      ty = py;
      driving = true;
      cur.auto = false;
    } else if (motion && tour.length) {
      if (!cur.auto || t >= tourNext) {
        if (!cur.auto) {
          cur.auto = true;
          tourNext = t + 0.8;
        } else {
          tourIndex = (tourIndex + 1) % tour.length;
          tourNext = t + 2.6;
        }
      }
      const target = tour[tourIndex];
      tx = target.x;
      ty = target.y;
    }
    if (!cur.placed && (driving || cur.auto)) {
      cur.x = tx;
      cur.y = ty;
      cur.placed = true;
    }
    cur.presence = driving
      ? Math.min(1, cur.presence + dt * 4)
      : Math.max(0, cur.presence - dt * 2);

    if (motion) {
      const k = cur.auto ? 18 : 95;
      const damp = 2 * Math.sqrt(k) * (cur.auto ? 1 : 0.85);
      cur.vx += ((tx - cur.x) * k - cur.vx * damp) * dt;
      cur.vy += ((ty - cur.y) * k - cur.vy * damp) * dt;
      cur.x += cur.vx * dt;
      cur.y += cur.vy * dt;
      const ptx = driving && W ? (cur.x / W - 0.5) * 2 : 0;
      const pty = driving && H ? (cur.y / H - 0.5) * 2 : 0;
      const ease = 1 - Math.exp(-dt * 3);
      pv.x += (ptx - pv.x) * ease;
      pv.y += (pty - pv.y) * ease;
    } else {
      cur.x = tx;
      cur.y = ty;
    }
    cardShift.x = -pv.x * 9;
    cardShift.y = -pv.y * 6;

    for (const n of nodes) place(n);

    // Proximity → energy. Rises quickly, fades slowly: a brief afterglow.
    const strength = driving ? 1 : cur.auto ? 0.8 : 0;
    const reach = driving ? REACH : 110;
    for (const n of nodes) {
      const { hw, hh } = glyphSize(n.def, stage.w);
      const dx = Math.max(Math.abs(cur.x - n.x) - hw, 0);
      const dy = Math.max(Math.abs(cur.y - n.y) - hh, 0);
      const target =
        strength * (1 - smoothstep(18, reach, Math.hypot(dx, dy))) * maskAt(n.x, n.y);
      n.energy = !motion
        ? target
        : n.energy +
          (target - n.energy) *
            (1 - Math.exp(-dt * (target > n.energy ? 12 : 1.4)));
      n.morph += (n.energy - n.morph) * (1 - Math.exp(-dt * 2.5));
    }
    for (const s of snippets) {
      const depth = s.def.depth ?? 0.3;
      let x = stage.x + s.def.x * stage.w;
      let y = stage.y + s.def.y * stage.h;
      if (motion) {
        x += Math.sin(t * 0.4 + s.phase) * 1.5 - pv.x * (2 + depth * 7);
        y += Math.cos(t * 0.33 + s.phase) * 1.5 - pv.y * (1.5 + depth * 5);
        y += -rootTop * (1 - depth) * 0.08;
      }
      s.x = x;
      s.y = y;
      const dx = Math.max(s.x - cur.x, 0, cur.x - (s.x + s.w));
      const dy = Math.max(s.y - cur.y, 0, cur.y - (s.y + s.h));
      const target =
        (driving ? 1 : 0) * (1 - smoothstep(10, REACH, Math.hypot(dx, dy)));
      s.energy = !motion
        ? target
        : s.energy +
          (target - s.energy) *
            (1 - Math.exp(-dt * (target > s.energy ? 8 : 1.2)));
    }

    // A strongly lit node switches on every flow that passes through it.
    for (const f of flows) {
      let peak = 0;
      for (const n of f.nodes) peak = Math.max(peak, n.energy);
      const target = peak > 0.55 ? 1 : 0;
      f.active = !motion
        ? target * 0.6
        : f.active +
          (target - f.active) *
            (1 - Math.exp(-dt * (target > f.active ? 5 : 0.9)));
    }
    for (const e of edges) {
      const a = anchor(e.a, e.b);
      const b = anchor(e.b, e.a);
      e.pts = route(a, b, e.def.route);
      e.len = polylineLength(e.pts);
      let flow = 0;
      for (const f of e.flows) flow = Math.max(flow, f.active);
      e.hl = Math.max(Math.max(e.a.energy, e.b.energy) * 0.55, flow * 0.8);
    }

    // Data packets: occasional ambient traffic, more along a lit flow.
    if (motion && introDone) {
      if (t >= nextAmbient && flows.length) {
        spawn(flows[Math.floor(Math.random() * flows.length)]);
        nextAmbient = t + 3 + Math.random() * 2.5;
      }
      const lit = flows.reduce<FlowState | null>(
        (best, f) => (f.active > 0.6 && (!best || f.active > best.active) ? f : best),
        null,
      );
      if (lit && t >= nextFlowPacket) {
        spawn(lit);
        nextFlowPacket = t + 1.1;
      }
      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i];
        p.s += p.speed * dt;
        if (p.s > flowLength(p.flow) + 30) packets.splice(i, 1);
      }
    }
  }

  function spawn(flow: FlowState) {
    if (packets.length >= 6 || !flow.legs.length) return;
    packets.push({ flow, s: 0, speed: 125 + Math.random() * 40 });
  }

  function flowLength(f: FlowState) {
    let len = 0;
    for (const leg of f.legs) len += leg.edge.len;
    return len;
  }

  function flowPoint(f: FlowState, s: number): Pt | null {
    for (const leg of f.legs) {
      const len = leg.edge.len;
      if (s <= len) {
        const pts = leg.reverse ? [...leg.edge.pts].reverse() : leg.edge.pts;
        return pointAt(pts, s);
      }
      s -= len;
    }
    return null;
  }

  // ------------------------------------------------------------- drawing

  function draw() {
    const p = palette;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, W, H);
    if (!W || !H) return;
    c.lineCap = "round";
    c.lineJoin = "round";

    // Cursor light and the grid it reveals.
    if (cur.presence > 0.01) {
      const r = 260;
      const g = c.createRadialGradient(cur.x, cur.y, 0, cur.x, cur.y, r);
      g.addColorStop(0, rgba(p.accent, p.spotAlpha * cur.presence));
      g.addColorStop(1, rgba(p.accent, 0));
      c.fillStyle = g;
      c.fillRect(cur.x - r, cur.y - r, r * 2, r * 2);

      const R = 175;
      const ox = stage.x % GRID;
      const oy = stage.y % GRID;
      const x0 = Math.floor((cur.x - R - ox) / GRID) * GRID + ox;
      const y0 = Math.floor((cur.y - R - oy) / GRID) * GRID + oy;
      c.fillStyle = rgba(p.dark ? p.strong : p.glyph, 1);
      for (let gx = x0; gx <= cur.x + R; gx += GRID) {
        for (let gy = y0; gy <= cur.y + R; gy += GRID) {
          const d = Math.hypot(gx - cur.x, gy - cur.y);
          if (d > R) continue;
          const a = p.gridAlpha * 0.5 * cur.presence * (1 - d / R) ** 2 * maskAt(gx, gy);
          if (a < 0.01) continue;
          c.globalAlpha = a;
          c.fillRect(gx - 0.75, gy - 0.75, 1.5, 1.5);
        }
      }
      c.globalAlpha = 1;
    }

    for (const e of edges) drawEdge(e);
    for (const s of snippets) drawSnippet(s);
    drawCropMarks();
    for (const n of nodes) drawNode(n);
    for (const pk of packets) drawPacket(pk);
    for (const n of nodes) {
      const a = smoothstep(0.32, 0.8, n.energy) * introAt(n.order);
      if (a > 0.01 && n.def.label) drawLabel(n, a);
    }
  }

  function strokePartial(pts: Pt[], fraction: number) {
    let remaining = polylineLength(pts) * fraction;
    c.beginPath();
    c.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length && remaining > 0; i++) {
      const seg = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      const k = Math.min(1, remaining / (seg || 1));
      c.lineTo(
        pts[i - 1].x + (pts[i].x - pts[i - 1].x) * k,
        pts[i - 1].y + (pts[i].y - pts[i - 1].y) * k,
      );
      remaining -= seg;
    }
    c.stroke();
  }

  function drawEdge(e: EdgeState) {
    const p = palette;
    const f = introAt(e.order);
    if (f <= 0 || e.pts.length < 2) return;
    const m = Math.min(maskAt(e.a.x, e.a.y), maskAt(e.b.x, e.b.y));
    c.setLineDash(e.def.dashed ? [3, 4] : []);
    c.lineWidth = 1;
    c.strokeStyle = rgba(p.wire, p.wireAlpha * m);
    strokePartial(e.pts, f);
    if (e.hl > 0.02) {
      c.lineWidth = 1.25;
      c.strokeStyle = rgba(p.accent, e.hl * 0.9 * m);
      if (p.glow) {
        c.shadowColor = rgba(p.accent, 0.6);
        c.shadowBlur = 6 * e.hl;
      }
      strokePartial(e.pts, f);
      c.shadowBlur = 0;
    }
    c.setLineDash([]);
  }

  function drawSnippet(s: SnippetState) {
    const p = palette;
    const f = introAt(s.order);
    if (f <= 0) return;
    const m = maskAt(s.x + s.w / 2, s.y + s.h / 2);
    const base = p.snippetAlpha * (1 - s.energy) + 0.88 * s.energy;
    // Code fades out where its space ends rather than crossing a line.
    const limit = s.def.maxW ? s.x + s.def.maxW * stage.w : Infinity;
    let budget = Math.floor(s.chars * f); // typed in during the intro
    c.font = fonts.code;
    c.textBaseline = "top";
    s.def.lines.forEach((line, row) => {
      if (budget <= 0) return;
      const text = line.slice(0, budget);
      budget -= line.length;
      let x = s.x;
      for (const token of text.split(/(\s+|[(),;{}`.:=]|"[^"]*")/)) {
        if (!token) continue;
        const w = c.measureText(token).width;
        const fade = 1 - smoothstep(limit - 44, limit, x + w);
        if (fade <= 0.01) break;
        const kw = KEYWORDS.has(token);
        const str = token.startsWith('"');
        const alpha = base * m * fade;
        c.fillStyle = kw
          ? rgba(p.accent, alpha * 1.15)
          : str
            ? rgba(p.mark, alpha * 1.1)
            : rgba(p.text, alpha);
        c.fillText(token, x, s.y + row * 15);
        x += w;
      }
    });
  }

  function drawCropMarks() {
    if (!card) return;
    const p = palette;
    const f = introAt(0.85);
    if (f <= 0) return;
    const x = card.x + cardShift.x;
    const y = card.y + cardShift.y;
    const off = 9;
    const arm = 11 * f;
    c.lineWidth = 1;
    c.strokeStyle = rgba(p.mark, 0.7 * f);
    c.beginPath();
    for (const [cx, cy, sx, sy] of [
      [x - off, y - off, 1, 1],
      [x + card.w + off, y - off, -1, 1],
      [x - off, y + card.h + off, 1, -1],
      [x + card.w + off, y + card.h + off, -1, -1],
    ]) {
      c.moveTo(cx + sx * arm, cy);
      c.lineTo(cx, cy);
      c.lineTo(cx, cy + sy * arm);
    }
    c.stroke();
  }

  function drawNode(n: NodeState) {
    const p = palette;
    const f = introAt(n.order);
    if (f <= 0) return;
    const e = n.energy;
    const m = maskAt(n.x, n.y);
    const a = (p.glyphAlpha + (1 - p.glyphAlpha) * e * 0.9) * m * f;
    const col = mix(p.glyph, p.accent, smoothstep(0, 0.7, e));
    const s = (0.75 + 0.25 * f) * (1 + e * 0.08);
    const stroke = rgba(col, a);
    const fill = rgba(p.bg, Math.min(1, f * 1.2));

    c.save();
    c.translate(n.x, n.y);
    c.scale(s, s);
    c.lineWidth = 1.1;
    c.strokeStyle = stroke;
    c.fillStyle = fill;
    if (p.glow && e > 0.05) {
      c.shadowColor = rgba(p.accent, 0.55 * e);
      c.shadowBlur = 10 * e;
    }

    switch (n.def.kind) {
      case "client": {
        c.beginPath();
        c.roundRect(-13, -9, 26, 18, 2);
        c.fill();
        c.stroke();
        c.shadowBlur = 0;
        c.beginPath();
        c.moveTo(-13, -4.5);
        c.lineTo(13, -4.5);
        c.stroke();
        c.fillStyle = rgba(col, a * (0.35 + 0.5 * e));
        c.fillRect(-9.5, -1.5, 7, 7);
        c.fillRect(-0.5, -1.5, 10, 2.5);
        c.fillRect(-0.5, 3, 7, 2.5);
        break;
      }
      case "gateway": {
        c.beginPath();
        c.moveTo(0, -9);
        c.lineTo(9, 0);
        c.lineTo(0, 9);
        c.lineTo(-9, 0);
        c.closePath();
        c.fill();
        c.stroke();
        c.shadowBlur = 0;
        c.beginPath();
        c.moveTo(-4, 0);
        c.lineTo(4, 0);
        c.moveTo(1.5, -2.5);
        c.lineTo(4, 0);
        c.lineTo(1.5, 2.5);
        c.stroke();
        break;
      }
      case "service": {
        c.beginPath();
        for (let i = 0; i < 6; i++) {
          const ang = (Math.PI / 3) * i;
          const fn = i ? c.lineTo : c.moveTo;
          fn.call(c, Math.cos(ang) * 8.5, Math.sin(ang) * 8.5);
        }
        c.closePath();
        c.fill();
        c.stroke();
        c.shadowBlur = 0;
        c.fillStyle = rgba(col, a * (0.5 + 0.5 * e));
        c.beginPath();
        c.arc(0, 0, 2, 0, Math.PI * 2);
        c.fill();
        break;
      }
      case "database": {
        c.beginPath();
        c.ellipse(0, -6.5, 7, 2.5, 0, 0, Math.PI * 2);
        c.moveTo(-7, -6.5);
        c.lineTo(-7, 6.5);
        c.ellipse(0, 6.5, 7, 2.5, 0, Math.PI, 0, true);
        c.lineTo(7, -6.5);
        c.fill();
        c.stroke();
        c.shadowBlur = 0;
        c.beginPath();
        c.ellipse(0, 0, 7, 2.5, 0, 0, Math.PI);
        c.stroke();
        break;
      }
      case "queue": {
        const half = ((n.def.span ?? 0.18) * stage.w) / 2;
        c.beginPath();
        c.roundRect(-half, -4, half * 2, 8, 4);
        c.fill();
        c.stroke();
        c.shadowBlur = 0;
        // Messages moving along the stream.
        const shift = motion ? (t * 16) % 10 : 0;
        c.save();
        c.beginPath();
        c.rect(-half + 4, -4, half * 2 - 8, 8);
        c.clip();
        c.strokeStyle = rgba(col, a * (0.55 + 0.45 * e));
        c.beginPath();
        for (let x = -half + shift; x < half; x += 10) {
          c.moveTo(x, -1.5);
          c.lineTo(x, 1.5);
        }
        c.stroke();
        c.restore();
        break;
      }
      case "etl": {
        for (let i = 0; i < 3; i++) {
          const wave = motion ? 0.5 + 0.5 * Math.sin(t * 5 - i * 1.2) : 1;
          c.strokeStyle = rgba(col, a * (0.55 + 0.45 * (1 - e + e * wave)));
          c.beginPath();
          c.moveTo(-11 + i * 8, -5);
          c.lineTo(-6 + i * 8, 0);
          c.lineTo(-11 + i * 8, 5);
          c.stroke();
        }
        break;
      }
      case "chart": {
        c.beginPath();
        c.roundRect(-29, -18, 58, 36, 3);
        c.fill();
        c.stroke();
        c.shadowBlur = 0;
        const A = [0.35, 0.62, 0.44, 0.8, 0.56];
        const B = [0.55, 0.42, 0.74, 0.6, 0.92];
        c.fillStyle = rgba(mix(p.glyph, p.accent, 0.5 + 0.5 * e), a * 0.55);
        const pts: Pt[] = [];
        for (let i = 0; i < 5; i++) {
          const h = (A[i] + (B[i] - A[i]) * n.morph) * 20;
          const x = -22 + i * 9.5;
          c.fillRect(x, 13 - h, 6, h);
          pts.push({ x: x + 3, y: 9 - h });
        }
        c.strokeStyle = rgba(p.accent, a * (0.5 + 0.5 * e));
        c.beginPath();
        pts.forEach((pt, i) => (i ? c.lineTo(pt.x, pt.y - 4) : c.moveTo(pt.x, pt.y - 4)));
        c.stroke();
        break;
      }
      case "neural": {
        const cols = [3, 4, 2];
        const layers = cols.map((count, ci) =>
          Array.from({ length: count }, (_, ri) => ({
            x: -16 + ci * 16,
            y: (ri - (count - 1) / 2) * 9,
          })),
        );
        c.shadowBlur = 0;
        c.strokeStyle = rgba(col, a * 0.35);
        c.beginPath();
        for (let ci = 0; ci < layers.length - 1; ci++)
          for (const from of layers[ci])
            for (const to of layers[ci + 1]) {
              c.moveTo(from.x, from.y);
              c.lineTo(to.x, to.y);
            }
        c.stroke();
        layers.forEach((layer, ci) => {
          const wave = motion ? 0.5 + 0.5 * Math.sin(t * 4 - ci * 1.4) : 1;
          for (const pt of layer) {
            c.beginPath();
            c.arc(pt.x, pt.y, 2.6, 0, Math.PI * 2);
            c.fillStyle = fill;
            c.fill();
            c.strokeStyle = stroke;
            c.stroke();
            if (e > 0.05) {
              c.fillStyle = rgba(p.accent, a * e * wave);
              c.fill();
            }
          }
        });
        break;
      }
      case "stage": {
        c.beginPath();
        c.arc(0, 0, 4, 0, Math.PI * 2);
        c.fill();
        c.stroke();
        if (e > 0.05) {
          c.fillStyle = rgba(p.accent, a * e);
          c.fill();
        }
        break;
      }
      case "container": {
        // Isometric box.
        c.beginPath();
        c.moveTo(0, -8);
        c.lineTo(8, -4);
        c.lineTo(8, 5);
        c.lineTo(0, 9);
        c.lineTo(-8, 5);
        c.lineTo(-8, -4);
        c.closePath();
        c.fill();
        c.stroke();
        c.shadowBlur = 0;
        c.beginPath();
        c.moveTo(-8, -4);
        c.lineTo(0, 0);
        c.lineTo(8, -4);
        c.moveTo(0, 0);
        c.lineTo(0, 9);
        c.stroke();
        break;
      }
      case "port": {
        c.strokeStyle = rgba(mix(p.mark, p.accent, e), (0.85 + 0.15 * e) * f);
        c.beginPath();
        c.rect(-3, -3, 6, 6);
        c.fill();
        c.stroke();
        if (e > 0.05) {
          c.fillStyle = rgba(p.accent, e * f);
          c.fill();
        }
        break;
      }
    }
    c.restore();
    c.shadowBlur = 0;
  }

  function drawPacket(pk: Packet) {
    const p = palette;
    const head = flowPoint(pk.flow, pk.s);
    if (!head) return;
    const tail = flowPoint(pk.flow, Math.max(0, pk.s - 22)) ?? head;
    const m = maskAt(head.x, head.y);
    const g = c.createLinearGradient(tail.x, tail.y, head.x, head.y);
    g.addColorStop(0, rgba(p.accent, 0));
    g.addColorStop(1, rgba(p.accent, 0.85 * m));
    c.strokeStyle = g;
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(tail.x, tail.y);
    c.lineTo(head.x, head.y);
    c.stroke();
    if (p.glow) {
      c.shadowColor = rgba(p.accent, 0.8);
      c.shadowBlur = 8;
    }
    c.fillStyle = rgba(p.accent, 0.95 * m);
    c.beginPath();
    c.arc(head.x, head.y, 2.1, 0, Math.PI * 2);
    c.fill();
    c.shadowBlur = 0;
  }

  function drawLabel(n: NodeState, a: number) {
    const p = palette;
    const title = (n.def.label ?? "").toUpperCase();
    const detail = n.def.detail;
    const side = n.def.labelSide ?? "below";
    const { hw, hh } = glyphSize(n.def, stage.w);

    c.font = fonts.label;
    if ("letterSpacing" in c) c.letterSpacing = "0.9px";
    const tw = c.measureText(title).width;
    if ("letterSpacing" in c) c.letterSpacing = "0px";
    c.font = fonts.detail;
    const dw = detail ? c.measureText(detail).width : 0;
    const w = Math.max(tw, dw);
    const h = detail ? 26 : 12;
    const gap = 9;
    const slide = (1 - a) * 4;

    // Try the preferred side first, then the others, so a label never
    // hides behind the photograph or crowds the hero text.
    const place = (sd: LabelSide) => {
      if (sd === "right") return { x: n.x + hw + gap + slide, y: n.y - h / 2 };
      if (sd === "left") return { x: n.x - hw - gap - w - slide, y: n.y - h / 2 };
      if (sd === "above") return { x: n.x - w / 2, y: n.y - hh - gap - h - slide };
      return { x: n.x - w / 2, y: n.y + hh + gap + slide };
    };
    const blocked = (r: Pt) => {
      const box = { x: r.x - 6, y: r.y - 5, w: w + 12, h: h + 10 };
      const hits = (o: Rect | null, pad: number) =>
        !!o &&
        box.x < o.x + o.w + pad &&
        box.x + box.w > o.x - pad &&
        box.y < o.y + o.h + pad &&
        box.y + box.h > o.y - pad;
      const shifted = card && { ...card, x: card.x + cardShift.x, y: card.y + cardShift.y };
      return (
        box.x < 0 || box.y < 0 || box.x + box.w > W || box.y + box.h > H ||
        hits(shifted, 10) || hits(clear, 12)
      );
    };
    const order: LabelSide[] = [side, "right", "left", "below", "above"];
    let spot = place(side);
    for (const sd of order) {
      const candidate = place(sd);
      if (!blocked(candidate)) {
        spot = candidate;
        break;
      }
    }
    const x = clamp(spot.x, 6, W - w - 6);
    const y = clamp(spot.y, 4, H - h - 4);

    c.fillStyle = rgba(p.bg, 0.86 * a);
    c.fillRect(x - 5, y - 4, w + 10, h + 7);
    c.textBaseline = "top";
    c.font = fonts.label;
    if ("letterSpacing" in c) c.letterSpacing = "0.9px";
    c.fillStyle = rgba(p.strong, 0.92 * a);
    c.fillText(title, x, y);
    if ("letterSpacing" in c) c.letterSpacing = "0px";
    if (detail) {
      c.font = fonts.detail;
      c.fillStyle = rgba(p.text, 0.95 * a);
      c.fillText(detail, x, y + 13);
    }
  }

  // ---------------------------------------------------------------- loop

  function running() {
    return visible && !document.hidden;
  }

  function schedule() {
    if (!raf && running()) raf = requestAnimationFrame(frame);
  }

  function frame(now: number) {
    raf = 0;
    // Touch devices render every other frame (~30fps).
    if (!fine && motion && frameCount++ % 2) {
      schedule();
      return;
    }
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    if (motion) t += dt;
    if (introStart < 0) introStart = t + 0.25;
    if (!introDone && t - introStart > 2) introDone = true;

    update(dt, now);
    syncCard();
    draw();

    // With reduced motion, only keep drawing while something is changing.
    const settling =
      (cur.presence > 0.01 && cur.presence < 0.99) ||
      nodes.some((n) => Math.abs(n.energy - n.morph) > 0.01);
    if (motion || settling) schedule();
  }

  function syncCard() {
    if (!cardEl) return;
    if (
      Math.abs(cardShift.x - applied.x) < 0.05 &&
      Math.abs(cardShift.y - applied.y) < 0.05
    )
      return;
    applied.x = cardShift.x;
    applied.y = cardShift.y;
    cardEl.style.translate = `${applied.x.toFixed(2)}px ${applied.y.toFixed(2)}px`;
  }

  // ------------------------------------------------------------- events

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.seen = true;
    pointer.lastMove = performance.now();
    schedule();
  };
  const onPointerOut = (e: PointerEvent) => {
    if (!e.relatedTarget) pointer.seen = false; // left the window
  };
  const onVisibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
    } else {
      last = 0;
      schedule();
    }
  };
  const onMedia = () => {
    const nowWide = mqWide.matches;
    fine = mqFine.matches;
    motion = !mqReduce.matches;
    if (nowWide !== wide) {
      wide = nowWide;
      buildScene();
    }
    measure();
    schedule();
  };

  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        last = 0;
        schedule();
      } else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    },
    { rootMargin: "80px" },
  );
  io.observe(root);

  const ro = new ResizeObserver(() => {
    measure();
    schedule();
  });
  ro.observe(root);
  if (clearEl) ro.observe(clearEl);

  // Theme changes redraw synchronously so a view-transition snapshot
  // captures the canvas already in its new colours.
  const mo = new MutationObserver(() => {
    palette = readPalette();
    draw();
  });
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("pointerout", onPointerOut);
  document.addEventListener("visibilitychange", onVisibility);
  mqWide.addEventListener("change", onMedia);
  mqFine.addEventListener("change", onMedia);
  mqReduce.addEventListener("change", onMedia);
  document.fonts?.ready.then(() => {
    fonts = readFonts();
    measure();
  });

  return {
    destroy() {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("visibilitychange", onVisibility);
      mqWide.removeEventListener("change", onMedia);
      mqFine.removeEventListener("change", onMedia);
      mqReduce.removeEventListener("change", onMedia);
      if (cardEl) cardEl.style.translate = "";
    },
  };
}
