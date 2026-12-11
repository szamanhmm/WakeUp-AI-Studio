/*!
 * Cyber Dolphin Canvas
 * Zero-dependency procedural 3D low-poly hologram dolphin for HTML5 Canvas 2D.
 * Design & Animation by C4U TECH (Saifuz Zaman) - https://c4utech.com
 * MIT License
 *
 * A real 3D mesh (lofted body, rostrum, melon, falcate dorsal fin, pectoral
 * fins and horizontal flukes) is generated at load, then projected, depth
 * sorted, lit and drawn every frame with plain Canvas 2D. No WebGL.
 */

export type CyberDolphinTheme = 'dark' | 'light';

export interface CyberDolphinOptions {
  container: HTMLElement;
  stageEl?: HTMLElement | null;
  targetEl?: HTMLElement | null;
  onTargetTouch?: (active: boolean) => void;
  touchHoldMs?: number;
  loop?: boolean;
  loopDelayMs?: number;
  theme?: CyberDolphinTheme;
  autoStart?: boolean;
  zIndex?: number;
}

export interface CyberDolphinController {
  replay: () => void;
  renderAt: (sec: number) => void;
  setTheme: (next: CyberDolphinTheme) => void;
  pause: () => void;
  resume: () => void;
  destroy: () => void;
}

interface Waypoint {
  x: number;
  y: number;
  d: number;
}

interface PoseState {
  x: number;
  y: number;
  ca: number;
  sa: number;
  cr: number;
  sr: number;
  depth: number;
  sc: number;
  t: number;
}

interface FxParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  r: number;
  kind: 'bubble' | 'spark';
}

interface FxRing {
  x: number;
  y: number;
  r: number;
  life: number;
  max: number;
}

type Face = [number, number, number, number];
type Edge = [number, number, number, number, number];
type NodeData = [number, number, number];

function clamp(x: number, a: number, b: number): number {
  return x < a ? a : x > b ? b : x;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function mix(a: readonly number[], b: readonly number[], t: number): [number, number, number] {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

function rgba(c: readonly number[], a: number): string {
  return `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${clamp(a, 0, 1).toFixed(3)})`;
}

function cr(p0: number, p1: number, p2: number, p3: number, u: number): number {
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * u +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u +
      (-p0 + 3 * p1 - 3 * p2 + p3) * u * u * u)
  );
}

function crd(p0: number, p1: number, p2: number, p3: number, u: number): number {
  return (
    0.5 *
    (-p0 +
      p2 +
      2 * (2 * p0 - 5 * p1 + 4 * p2 - p3) * u +
      3 * (-p0 + 3 * p1 - 3 * p2 + p3) * u * u)
  );
}

function rng(seed: number): () => number {
  return function () {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const L = 240; // model length: nose at x = +L/2, tail stock at x = -L/2
const TILT = 0.38; // camera looks slightly down onto the back
const AMP = 0.12; // tail wiggle amplitude (fraction of body length)
const OMEGA = 12; // tail wiggle speed (rad/s)

// Body profile along u (0 = beak tip, 1 = tail stock): [u, top, bottom, halfWidth]
const PROF: ReadonlyArray<[number, number, number, number]> = [
  [0.0, -0.004, 0.005, 0.004],
  [0.025, -0.009, 0.011, 0.009],
  [0.06, -0.012, 0.016, 0.014],
  [0.09, -0.02, 0.022, 0.021],
  [0.115, -0.042, 0.03, 0.032],
  [0.15, -0.066, 0.042, 0.047],
  [0.2, -0.086, 0.058, 0.062],
  [0.27, -0.1, 0.074, 0.074],
  [0.35, -0.106, 0.082, 0.079],
  [0.45, -0.1, 0.078, 0.073],
  [0.55, -0.087, 0.066, 0.06],
  [0.65, -0.067, 0.049, 0.044],
  [0.75, -0.046, 0.031, 0.027],
  [0.85, -0.028, 0.017, 0.013],
  [0.93, -0.017, 0.01, 0.007],
  [0.98, -0.011, 0.006, 0.005],
];

function prof(u: number): [number, number, number, number] {
  const n = PROF.length;
  if (u <= PROF[0][0]) return PROF[0];
  if (u >= PROF[n - 1][0]) return PROF[n - 1];
  let k = 0;
  while (u > PROF[k + 1][0]) k++;
  const a = PROF[Math.max(0, k - 1)];
  const b = PROF[k];
  const c = PROF[k + 1];
  const d = PROF[Math.min(n - 1, k + 2)];
  const t = (u - b[0]) / (c[0] - b[0]);
  return [
    u,
    cr(a[1], b[1], c[1], d[1], t),
    cr(a[2], b[2], c[2], d[2], t),
    cr(a[3], b[3], c[3], d[3], t),
  ];
}

function midY(u: number): number {
  const p = prof(u);
  return (p[1] + p[2]) / 2;
}

const MESH = (() => {
  const rand = rng(20261211);
  const V: Array<[number, number, number, number]> = [];
  const F: Face[] = [];

  function vtx(u: number, y: number, z: number): number {
    V.push([L * (0.5 - u), y * L, z * L, u]);
    return V.length - 1;
  }

  function bodyFace(a: number, b: number, c: number) {
    const A = V[a];
    const B = V[b];
    const C = V[c];
    const ux = B[0] - A[0],
      uy = B[1] - A[1],
      uz = B[2] - A[2];
    const vx = C[0] - A[0],
      vy = C[1] - A[1],
      vz = C[2] - A[2];
    const nx = uy * vz - uz * vy,
      ny = uz * vx - ux * vz,
      nz = ux * vy - uy * vx;
    const gu = (A[3] + B[3] + C[3]) / 3;
    const gy = (A[1] + B[1] + C[1]) / 3 - midY(gu) * L;
    const gz = (A[2] + B[2] + C[2]) / 3;
    const gx = (A[0] + B[0] + C[0]) / 3 - L * (0.5 - gu);
    if (nx * gx + ny * gy + nz * gz < 0) F.push([a, c, b, 0]);
    else F.push([a, b, c, 0]);
  }

  const R = 36;
  const M = 14;
  const rings: number[][] = [];

  for (let i = 0; i < R; i++) {
    const u = 0.98 * Math.pow(i / (R - 1), 1.18);
    const p = prof(u);
    const c = (p[1] + p[2]) / 2;
    const hh = (p[2] - p[1]) / 2;
    const ring: number[] = [];
    for (let j = 0; j < M; j++) {
      const th = (2 * Math.PI * (j + (i % 2) * 0.5)) / M;
      const jit = i > 1 && i < R - 2 ? 1 + (rand() - 0.5) * 0.08 : 1;
      ring.push(vtx(u, c - hh * Math.cos(th) * jit, p[3] * Math.sin(th) * jit));
    }
    rings.push(ring);
  }

  for (let i = 0; i < R - 1; i++) {
    for (let j = 0; j < M; j++) {
      const a = rings[i][j];
      const b = rings[i][(j + 1) % M];
      const c2 = rings[i + 1][j];
      const d = rings[i + 1][(j + 1) % M];
      if (i % 2 === 0) {
        bodyFace(a, b, c2);
        bodyFace(b, d, c2);
      } else {
        bodyFace(a, b, d);
        bodyFace(a, d, c2);
      }
    }
  }

  const noseTip = vtx(-0.006, midY(0), 0);
  const tailEnd = vtx(0.992, midY(0.98), 0);
  for (let j = 0; j < M; j++) {
    bodyFace(noseTip, rings[0][j], rings[0][(j + 1) % M]);
    bodyFace(tailEnd, rings[R - 1][j], rings[R - 1][(j + 1) % M]);
  }
  const nBody = F.length;

  function sheet(rows: number[][][]): number[][] {
    const ids: number[][] = [];
    for (let k = 0; k < rows.length; k++) {
      ids.push([]);
      for (let m = 0; m < rows[k].length; m++) {
        ids[k].push(vtx(rows[k][m][0], rows[k][m][1], rows[k][m][2]));
      }
    }
    for (let k = 0; k < rows.length - 1; k++) {
      for (let m = 0; m < rows[k].length - 1; m++) {
        const a0 = ids[k][m],
          b0 = ids[k][m + 1],
          c0 = ids[k + 1][m],
          d0 = ids[k + 1][m + 1];
        F.push([a0, b0, d0, 1], [a0, d0, c0, 1]);
      }
    }
    return ids;
  }

  function row3(f: number[], b: number[], z0?: number): number[][] {
    return [f, [(f[0] + b[0]) / 2, (f[1] + b[1]) / 2, z0 == null ? (f[2] + b[2]) / 2 : z0], b];
  }

  // dorsal fin (falcate, swept back)
  const rows: number[][][] = [];
  const K = 6;
  const dTipU = 0.64;
  const dTipY = prof(0.47)[1] - 0.112;
  for (let i = 0; i < K; i++) {
    const s = i / (K - 1);
    const uF = lerp(0.4, dTipU, s * s);
    const uB = lerp(0.585, dTipU, s) - 0.045 * Math.sin(Math.PI * s);
    const yF = lerp(prof(0.4)[1] + 0.006, dTipY, Math.pow(s, 0.85));
    const yB = lerp(prof(0.585)[1] + 0.006, dTipY, s);
    rows.push(row3([uF, yF, 0], [uB, yB, 0], 0));
  }
  sheet(rows);

  // pectoral fins
  [1, -1].forEach((sg) => {
    const pf = prof(0.215);
    const pb = prof(0.285);
    const pt = prof(0.25);
    const tip = [0.375, pt[2] + 0.075, sg * (pt[3] + 0.05)];
    const bf = [0.215, lerp((pf[1] + pf[2]) / 2, pf[2], 0.62), sg * pf[3] * 0.78];
    const bb = [0.285, lerp((pb[1] + pb[2]) / 2, pb[2], 0.62), sg * pb[3] * 0.78];
    const r2: number[][][] = [];
    for (let k = 0; k < 5; k++) {
      const t = k / 4;
      const f = [lerp(bf[0], tip[0], Math.pow(t, 1.3)), lerp(bf[1], tip[1], t), lerp(bf[2], tip[2], t)];
      const b2 = [
        lerp(bb[0], tip[0], t) - 0.022 * Math.sin(Math.PI * t),
        lerp(bb[1], tip[1], Math.pow(t, 1.2)),
        lerp(bb[2], tip[2], t),
      ];
      r2.push(row3(f, b2));
    }
    sheet(r2);
  });

  // horizontal tail flukes
  const tailY = midY(0.97);
  let notch = -1;
  [1, -1].forEach((sg) => {
    const r3: number[][][] = [];
    for (let k = 0; k < 6; k++) {
      const t = k / 5;
      const f = [0.945 + 0.13 * Math.pow(t, 1.4), tailY, sg * (0.006 + 0.13 * t)];
      const b3 = [1.035 + 0.04 * t - 0.028 * Math.sin(Math.PI * t), tailY, sg * 0.136 * t];
      r3.push(row3(f, b3));
    }
    const ids = sheet(r3);
    if (notch < 0) notch = ids[0][2];
  });

  // eyes
  const ep = prof(0.118);
  const eyeY = (ep[1] + ep[2]) / 2 - 0.003;
  const eyeR = vtx(0.118, eyeY, ep[3] * 0.93);
  const eyeL = vtx(0.118, eyeY, -ep[3] * 0.93);

  // edges with adjacency + tangle weight
  const map: Record<string, Edge> = {};
  const E: Edge[] = [];
  F.forEach((f, fi) => {
    for (let k = 0; k < 3; k++) {
      const p0 = f[k];
      const p1 = f[(k + 1) % 3];
      const key = p0 < p1 ? `${p0}_${p1}` : `${p1}_${p0}`;
      let e = map[key];
      if (!e) {
        const um = (V[p0][3] + V[p1][3]) / 2;
        const w = f[3] ? 1 : Math.max(clamp((0.2 - um) / 0.12, 0, 1), clamp((um - 0.86) / 0.1, 0, 1));
        e = map[key] = [p0, p1, fi, -1, w];
        E.push(e);
      } else {
        e[3] = fi;
      }
    }
  });

  const nMesh = eyeR;
  const segs: Array<[number, number]> = [];
  let tries = 0;
  while (segs.length < 30 && tries++ < 4000) {
    const ia = (rand() * nMesh) | 0;
    const ib = (rand() * nMesh) | 0;
    const dx = V[ia][0] - V[ib][0],
      dy = V[ia][1] - V[ib][1],
      dz = V[ia][2] - V[ib][2];
    const dd = Math.sqrt(dx * dx + dy * dy + dz * dz) / L;
    if (dd > 0.05 && dd < 0.17) segs.push([ia, ib]);
  }

  const nodes: NodeData[] = [];
  for (let i = 0; i < 90; i++) nodes.push([(rand() * nMesh) | 0, rand() * 6.28, rand()]);

  return { v: V, f: F, e: E, nBody, segs, nodes, eyeR, eyeL, tail: notch };
})();

const PALETTES = {
  dark: {
    edge: [45, 212, 237],
    node: [125, 238, 255],
    deep: [29, 78, 216],
    hot: [230, 253, 255],
    body: [8, 60, 80],
    fill: 0.05,
  },
  light: {
    edge: [14, 116, 144],
    node: [8, 145, 178],
    deep: [30, 64, 175],
    hot: [12, 74, 110],
    body: [186, 230, 253],
    fill: 0.08,
  },
} as const;

const LV = (() => {
  const x = -0.35,
    y = -0.75,
    z = -0.55;
  const n = Math.sqrt(x * x + y * y + z * z);
  return [x / n, y / n, z / n] as const;
})();

export function createCyberDolphin(opts: CyberDolphinOptions): CyberDolphinController {
  const container = opts.container;
  const stageEl = opts.stageEl || null;
  const targetEl = opts.targetEl || null;
  const onTouch = opts.onTargetTouch || (() => {});
  const touchHoldMs = opts.touchHoldMs ?? 1000;
  const loop = Boolean(opts.loop);
  const loopDelayMs = opts.loopDelayMs ?? 5000;
  let theme: CyberDolphinTheme = opts.theme === 'light' ? 'light' : 'dark';
  let pal = PALETTES[theme];
  const reduced =
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  if (getComputedStyle(container).position === 'static') {
    container.style.position = 'relative';
  }

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = `position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:${opts.zIndex ?? 20}`;
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const NV = MESH.v.length;
  const NF = MESH.f.length;
  const SX = new Float32Array(NV);
  const SY = new Float32Array(NV);
  const SZ = new Float32Array(NV);
  const VIS = new Uint8Array(NV);
  const FRONT = new Uint8Array(NF);
  const DRAWN = new Uint8Array(NF);
  const DEPTH = new Float32Array(NF);
  const LIT = new Float32Array(NF);
  const RIM = new Float32Array(NF);
  const list: number[] = [];

  let W = 0;
  let H = 0;
  let dpr = 1;
  let Ls = 300;
  let P: Waypoint[] = [];
  let T: number[] = [];
  let iF = 5;
  let wRect = { left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0 };
  let runT = 0;
  let lastNow = 0;
  let raf = 0;
  let loopTimer = 0;
  let touched = false;
  let touchUntil = 0;
  const particles: FxParticle[] = [];
  const rings: FxRing[] = [];
  let destroyed = false;
  let paused = false;
  let frozenAt: number | null = null;

  function bend(u: number, t: number): number {
    const k = u - 0.28;
    if (k <= 0) return 0;
    const g = (t - T[iF]) / 0.28;
    const flick = Math.exp(-g * g);
    return L * ((k * k) / 0.5184) * (AMP * Math.sin(OMEGA * t - 6.5 * u) - 0.2 * flick);
  }

  function pose(t: number): PoseState {
    const n = P.length;
    t = clamp(t, 0, T[n - 1] - 1e-4);
    let k = 0;
    while (k < n - 2 && t >= T[k + 1]) k++;
    const u = (t - T[k]) / (T[k + 1] - T[k]);
    let a = P[Math.max(0, k - 1)];
    const b = P[k];
    const c = P[k + 1];
    let d = P[Math.min(n - 1, k + 2)];
    if (k === 0) a = { x: 2 * b.x - c.x, y: 2 * b.y - c.y, d: 2 * b.d - c.d };
    if (k + 2 > n - 1) d = { x: 2 * c.x - b.x, y: 2 * c.y - b.y, d: 2 * c.d - b.d };
    const ang = Math.atan2(crd(a.y, b.y, c.y, d.y, u), crd(a.x, b.x, c.x, d.x, u));
    const flip = clamp(Math.cos(ang) * 2.5, -1, 1);
    const roll = Math.acos(flip) + TILT * flip;
    const depth = clamp(cr(a.d, b.d, c.d, d.d, u), 0, 1);
    return {
      x: cr(a.x, b.x, c.x, d.x, u),
      y: cr(a.y, b.y, c.y, d.y, u),
      ca: Math.cos(ang),
      sa: Math.sin(ang),
      cr: Math.cos(roll),
      sr: Math.sin(roll),
      depth,
      sc: (Ls / L) * (1 - 0.55 * depth),
      t,
    };
  }

  function xf(i: number, p: PoseState) {
    const v = MESH.v[i];
    const yb = v[1] + bend(v[3], p.t);
    const y2 = yb * p.cr - v[2] * p.sr;
    const z2 = yb * p.sr + v[2] * p.cr;
    SX[i] = p.x + p.sc * (v[0] * p.ca - y2 * p.sa);
    SY[i] = p.y + p.sc * (v[0] * p.sa + y2 * p.ca);
    SZ[i] = p.sc * z2;
  }

  function tailTip(p: PoseState): { x: number; y: number } {
    xf(MESH.tail, p);
    return { x: SX[MESH.tail], y: SY[MESH.tail] };
  }

  function rel(el: HTMLElement) {
    const c0 = container.getBoundingClientRect();
    const rects = el.getClientRects();
    const r = rects.length ? rects[0] : el.getBoundingClientRect();
    return {
      left: r.left - c0.left,
      top: r.top - c0.top,
      right: r.right - c0.left,
      bottom: r.bottom - c0.top,
      width: r.width,
      height: r.height,
    };
  }

  function build() {
    const box = container.getBoundingClientRect();
    W = box.width || window.innerWidth;
    H = box.height || window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(W * dpr));
    canvas.height = Math.max(1, Math.round(H * dpr));
    Ls = clamp(W * 0.34, 170, 470);

    const rawTarget = targetEl ? rel(targetEl) : null;
    const wr =
      rawTarget && rawTarget.width > 0
        ? rawTarget
        : { left: W * 0.25, top: H * 0.4, right: W * 0.45, bottom: H * 0.5, width: W * 0.2, height: H * 0.1 };
    wRect = wr;
    const wc = { x: wr.left + wr.width / 2, y: wr.top + wr.height / 2 };

    const rawStage = stageEl ? rel(stageEl) : null;
    const st =
      rawStage && rawStage.width > 10 && rawStage.height > 10
        ? rawStage
        : { left: W * 0.55, top: H * 0.1, width: W * 0.4, height: H * 0.8 };
    const sx = st.left + st.width / 2;
    const sy = st.top + st.height / 2;
    const minX = Ls * 0.35;

    P = [
      { x: sx + st.width * 0.3, y: Math.min(H + Ls * 0.12, sy + st.height * 0.65), d: 0.9 },
      { x: sx + st.width * 0.05, y: sy + st.height * 0.25, d: 0.55 },
      { x: Math.max(minX, wc.x + Ls * 0.9), y: Math.max(Ls * 0.25, wr.top - Ls * 0.4), d: 0 },
      { x: Math.max(minX, wc.x - Ls * 0.5), y: wr.top + Ls * 0.05, d: 0 },
      { x: Math.max(minX, wc.x - Ls * 0.3), y: wr.bottom + Ls * 0.55, d: 0.1 },
      { x: wc.x + Ls * 0.5, y: wc.y + Ls * 0.15, d: 0 },
      { x: wc.x + Ls * 1.2, y: wr.top - Ls * 0.05, d: 0 },
      { x: sx + st.width * 0.2, y: sy + st.height * 0.45, d: 0.5 },
      { x: sx + st.width * 0.38, y: H + Ls * 0.35, d: 1 },
    ];
    iF = 5;
    const speed = Ls * 1.45;

    function times() {
      T = [0];
      for (let i = 1; i < P.length; i++) {
        const dx = P[i].x - P[i - 1].x;
        const dy = P[i].y - P[i - 1].y;
        T.push(T[i - 1] + Math.max(0.22, Math.sqrt(dx * dx + dy * dy) / speed));
      }
    }

    times();
    for (let it = 0; it < 12; it++) {
      const tip = tailTip(pose(T[iF]));
      P[iF].x += (wc.x - tip.x) * 0.9;
      P[iF].y += (wc.y - tip.y) * 0.9;
      times();
    }
  }

  function spawn(x: number, y: number, vx: number, vy: number, life: number, r: number, kind: 'bubble' | 'spark') {
    particles.push({ x, y, vx, vy, life, max: life, r, kind });
  }

  function drawDolphin(p: PoseState, time: number) {
    if (!ctx) return;
    const depth = p.depth;
    const Fs = MESH.f;
    for (let i = 0; i < NV; i++) xf(i, p);

    VIS.fill(0);
    list.length = 0;
    for (let i = 0; i < NF; i++) {
      const f = Fs[i];
      const a = f[0],
        b = f[1],
        c = f[2];
      const ux = SX[b] - SX[a],
        uy = SY[b] - SY[a],
        uz = SZ[b] - SZ[a];
      const vx = SX[c] - SX[a],
        vy = SY[c] - SY[a],
        vz = SZ[c] - SZ[a];
      let nx = uy * vz - uz * vy,
        ny = uz * vx - ux * vz,
        nz = ux * vy - uy * vx;
      const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      nx /= len;
      ny /= len;
      nz /= len;
      FRONT[i] = nz < 0 ? 1 : 0;
      DRAWN[i] = FRONT[i] || f[3] ? 1 : 0;
      if (!DRAWN[i]) continue;
      if (nz > 0) {
        nx = -nx;
        ny = -ny;
        nz = -nz;
      }
      LIT[i] = Math.max(0, nx * LV[0] + ny * LV[1] + nz * LV[2]);
      RIM[i] = 1 - Math.abs(nz);
      DEPTH[i] = SZ[a] + SZ[b] + SZ[c];
      VIS[a] = VIS[b] = VIS[c] = 1;
      list.push(i);
    }
    list.sort((m, n) => DEPTH[n] - DEPTH[m]);

    ctx.save();
    ctx.globalAlpha = 1 - 0.75 * Math.pow(depth, 1.3);
    ctx.lineJoin = 'round';
    const edgeCol = mix(pal.edge, pal.deep, depth);
    const hotCol = mix(pal.hot, pal.deep, depth * 0.8);
    const nodeCol = mix(pal.node, pal.deep, depth * 0.8);

    ctx.lineWidth = 0.6;
    for (let q = 0; q < list.length; q++) {
      const i = list[q];
      const f = Fs[i];
      const L0 = LIT[i];
      const rim = RIM[i];
      const col = mix(pal.body, edgeCol, clamp(0.2 + 0.5 * L0 + 0.6 * rim, 0, 1));
      const al = (pal.fill + 0.16 * L0 + 0.42 * rim * rim) * (f[3] ? 0.85 : 1);
      ctx.fillStyle = rgba(col, al);
      ctx.strokeStyle = rgba(col, al * 0.6);
      ctx.beginPath();
      ctx.moveTo(SX[f[0]], SY[f[0]]);
      ctx.lineTo(SX[f[1]], SY[f[1]]);
      ctx.lineTo(SX[f[2]], SY[f[2]]);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    const E = MESH.e;
    const faint = new Path2D();
    const tangle = new Path2D();
    const sil = new Path2D();
    for (let i = 0; i < E.length; i++) {
      const e = E[i];
      const d0 = DRAWN[e[2]];
      const d1 = e[3] >= 0 ? DRAWN[e[3]] : 0;
      if (!d0 && !d1) continue;
      const isSil = e[3] < 0 || (e[2] < MESH.nBody && e[3] < MESH.nBody && FRONT[e[2]] !== FRONT[e[3]]);
      const path = isSil ? sil : e[4] > 0.35 ? tangle : faint;
      path.moveTo(SX[e[0]], SY[e[0]]);
      path.lineTo(SX[e[1]], SY[e[1]]);
    }
    ctx.strokeStyle = rgba(edgeCol, 0.12);
    ctx.lineWidth = 0.7;
    ctx.stroke(faint);
    ctx.strokeStyle = rgba(mix(edgeCol, hotCol, 0.25), 0.5);
    ctx.lineWidth = 0.8;
    ctx.stroke(tangle);
    ctx.strokeStyle = rgba(edgeCol, 0.16);
    ctx.lineWidth = 5;
    ctx.stroke(sil);
    ctx.strokeStyle = rgba(mix(edgeCol, hotCol, 0.35), 0.9);
    ctx.lineWidth = 1.2;
    ctx.stroke(sil);

    const con = new Path2D();
    const S = MESH.segs;
    for (let i = 0; i < S.length; i++) {
      if (!VIS[S[i][0]] || !VIS[S[i][1]]) continue;
      con.moveTo(SX[S[i][0]], SY[S[i][0]]);
      con.lineTo(SX[S[i][1]], SY[S[i][1]]);
    }
    ctx.strokeStyle = rgba(hotCol, 0.55);
    ctx.lineWidth = 0.9;
    ctx.stroke(con);

    const r0 = Math.max(0.9, 1.05 * p.sc);
    const N = MESH.nodes;
    for (let i = 0; i < N.length; i++) {
      const vi = N[i][0];
      if (!VIS[vi]) continue;
      const tw = 0.5 + 0.5 * Math.sin(time * 2.6 + N[i][1]);
      const rr = r0 * (0.8 + N[i][2] * 0.9);
      if (N[i][2] > 0.7) {
        ctx.fillStyle = rgba(nodeCol, 0.18 * tw);
        ctx.beginPath();
        ctx.arc(SX[vi], SY[vi], rr * 4, 0, 6.2832);
        ctx.fill();
      }
      ctx.fillStyle = rgba(mix(nodeCol, hotCol, tw * 0.5), 0.55 + 0.45 * tw);
      ctx.beginPath();
      ctx.arc(SX[vi], SY[vi], rr, 0, 6.2832);
      ctx.fill();
    }

    const eye = SZ[MESH.eyeR] < SZ[MESH.eyeL] ? MESH.eyeR : MESH.eyeL;
    ctx.fillStyle = rgba(hotCol, 0.25);
    ctx.beginPath();
    ctx.arc(SX[eye], SY[eye], r0 * 4.5, 0, 6.2832);
    ctx.fill();
    ctx.fillStyle = rgba(hotCol, 1);
    ctx.beginPath();
    ctx.arc(SX[eye], SY[eye], r0 * 1.8, 0, 6.2832);
    ctx.fill();
    ctx.restore();
  }

  function drawFx(dt: number) {
    if (!ctx) return;
    for (let i = rings.length - 1; i >= 0; i--) {
      const rg = rings[i];
      rg.life -= dt;
      if (rg.life <= 0) {
        rings.splice(i, 1);
        continue;
      }
      const k = 1 - rg.life / rg.max;
      ctx.strokeStyle = rgba(pal.edge, 0.55 * (1 - k));
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(rg.x, rg.y, rg.r * (0.2 + k), rg.r * (0.2 + k) * 0.45, 0, 0, 6.2832);
      ctx.stroke();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const q = particles[i];
      q.life -= dt;
      if (q.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      if (q.kind === 'bubble') q.vx += Math.sin(q.life * 6) * 6 * dt;
      else q.vy += 140 * dt;
      const al = q.life / q.max;
      ctx.strokeStyle = rgba(pal.node, 0.6 * al);
      ctx.fillStyle = rgba(pal.node, q.kind === 'bubble' ? 0.08 * al : 0.9 * al);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(q.x, q.y, q.r, 0, 6.2832);
      if (q.kind === 'bubble') ctx.stroke();
      ctx.fill();
    }
  }

  function release() {
    if (touched && touchUntil !== 0) {
      touchUntil = 0;
      onTouch(false);
    }
  }

  function frame(now: number) {
    raf = 0;
    if (destroyed || paused || !ctx) return;
    const dt = Math.min(0.05, Math.max(0, (now - lastNow) / 1000));
    lastNow = now;
    runT += dt;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const end = T[T.length - 1];
    const p = pose(runT);

    if (runT < end - 0.05) {
      drawDolphin(p, runT);
      const tip = { x: SX[MESH.tail], y: SY[MESH.tail] };
      if (p.depth > 0.2 && Math.random() < 0.35) {
        spawn(
          tip.x,
          tip.y,
          (Math.random() - 0.5) * 18,
          -22 - Math.random() * 30,
          1.6,
          1.5 + Math.random() * 2.5,
          'bubble'
        );
      }
      const pad = 14;
      if (
        !touched &&
        tip.x > wRect.left - pad &&
        tip.x < wRect.right + pad &&
        tip.y > wRect.top - pad &&
        tip.y < wRect.bottom + pad
      ) {
        touched = true;
        touchUntil = now + touchHoldMs;
        onTouch(true);
        rings.push({ x: tip.x, y: tip.y, r: Ls * 0.45, life: 1.1, max: 1.1 });
        rings.push({ x: tip.x, y: tip.y, r: Ls * 0.25, life: 0.8, max: 0.8 });
        for (let s = 0; s < 18; s++) {
          const an = Math.random() * 6.2832;
          const sp = 40 + Math.random() * 120;
          spawn(
            tip.x,
            tip.y,
            Math.cos(an) * sp,
            Math.sin(an) * sp - 60,
            0.7 + Math.random() * 0.5,
            1 + Math.random() * 1.6,
            'spark'
          );
        }
      }
    }
    if (touchUntil && now >= touchUntil) release();
    drawFx(dt);

    const busy = runT < end + 0.2 || particles.length > 0 || rings.length > 0 || touchUntil > 0;
    if (busy) {
      if (!raf) raf = requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, W, H);
      if (loop && !destroyed && !paused) {
        loopTimer = window.setTimeout(() => replay(false), loopDelayMs);
      }
    }
  }

  function drawStatic() {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    drawDolphin(pose(T[2]), 0);
  }

  function replay(initialEntry = false) {
    if (destroyed) return;
    clearTimeout(loopTimer);
    cancelAnimationFrame(raf);
    raf = 0;
    frozenAt = null;
    release();
    touched = false;
    touchUntil = 0;
    particles.length = 0;
    rings.length = 0;
    build();
    if (reduced) {
      drawStatic();
      return;
    }
    if (paused) return;
    runT = initialEntry && T.length > 1 ? T[1] * 0.72 : 0;
    lastNow = performance.now();
    frame(lastNow);
  }

  function realignOnFontLoad() {
    if (destroyed || P.length === 0) return;
    const keep = runT;
    build();
    runT = keep;
    if (frozenAt !== null) api.renderAt(frozenAt);
    else if (reduced) drawStatic();
  }

  let ro: ResizeObserver | null = null;
  let rzTimer = 0;
  function onResize() {
    clearTimeout(rzTimer);
    rzTimer = window.setTimeout(() => {
      if (destroyed) return;
      const keep = runT;
      build();
      runT = keep;
      if (frozenAt !== null) api.renderAt(frozenAt);
      else if (reduced) drawStatic();
    }, 120);
  }

  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(onResize);
    ro.observe(container);
  } else {
    window.addEventListener('resize', onResize);
  }

  const api: CyberDolphinController = {
    replay: () => replay(false),
    renderAt(sec: number) {
      if (!ctx) return;
      clearTimeout(loopTimer);
      cancelAnimationFrame(raf);
      raf = 0;
      frozenAt = sec;
      build();
      runT = sec;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      drawDolphin(pose(sec), sec);
    },
    setTheme(next: CyberDolphinTheme) {
      theme = next === 'light' ? 'light' : 'dark';
      pal = PALETTES[theme];
      if (frozenAt !== null) api.renderAt(frozenAt);
      else if (reduced) drawStatic();
    },
    pause() {
      if (paused || destroyed) return;
      paused = true;
      cancelAnimationFrame(raf);
      raf = 0;
      clearTimeout(loopTimer);
    },
    resume() {
      if (!paused || destroyed) return;
      paused = false;
      if (reduced || frozenAt !== null) return;
      lastNow = performance.now();
      const end = T.length ? T[T.length - 1] : 0;
      if (runT > 0 && runT < end + 0.2) {
        if (!raf) raf = requestAnimationFrame(frame);
      } else {
        replay();
      }
    },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(raf);
      clearTimeout(loopTimer);
      clearTimeout(rzTimer);
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', onResize);
      release();
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    },
  };

  if (opts.autoStart !== false) {
    replay(true);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(realignOnFontLoad);
    }
  }

  return api;
}
