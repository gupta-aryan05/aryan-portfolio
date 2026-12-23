import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  a: number;
  phase: number;
}

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
  a: number;
}

interface MapleLeaf {
  x: number;
  y: number;
  size: number;
  rot: number;
  vRot: number;
  vx: number;
  vy: number;
  sway: number;
  color: string;
}

interface Blade {
  x: number;
  yOffset: number;
  h: number;
  lean: number;
  phase: number;
  color: string;
  w: number;
}

function createRng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function drawMapleLeaf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rot: number,
  color: string,
  alpha = 1
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, size * 0.45);
  const lobes = [
    [-0.18, 0.2],
    [-0.65, 0.28],
    [-0.45, 0.0],
    [-0.95, -0.18],
    [-0.5, -0.32],
    [-0.62, -0.72],
    [-0.22, -0.52],
    [0, -1.05],
    [0.22, -0.52],
    [0.62, -0.72],
    [0.5, -0.32],
    [0.95, -0.18],
    [0.45, 0.0],
    [0.65, 0.28],
    [0.18, 0.2],
  ];
  for (const [lx, ly] of lobes) {
    ctx.lineTo(lx * size, ly * size);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function buildMoonCanvas(size: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  const r = size * 0.42;
  const cx = size / 2;
  const cy = size / 2;

  // Soft outer halo
  const halo = ctx.createRadialGradient(cx, cy, r * 0.75, cx, cy, size * 0.5);
  halo.addColorStop(0, "rgba(215, 222, 210, 0.22)");
  halo.addColorStop(0.55, "rgba(180, 192, 178, 0.07)");
  halo.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.5, 0, Math.PI * 2);
  ctx.fill();

  // Moon disc clipped
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  const grad = ctx.createRadialGradient(
    cx - r * 0.25,
    cy - r * 0.2,
    r * 0.05,
    cx,
    cy,
    r * 1.15
  );
  grad.addColorStop(0, "#d4d8cf");
  grad.addColorStop(0.55, "#aeb3aa");
  grad.addColorStop(1, "#666c65");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Crater maria blotches
  const rng = createRng(42);
  const maria = [
    [-0.32, -0.25, 0.34, 0.42],
    [0.16, -0.22, 0.28, 0.36],
    [-0.1, 0.06, 0.38, 0.3],
    [0.32, 0.18, 0.24, 0.28],
    [-0.45, 0.24, 0.26, 0.24],
    [0.08, 0.38, 0.22, 0.18],
  ];
  for (const [mx, my, mr, ma] of maria) {
    const gx = cx + mx * r;
    const gy = cy + my * r;
    const gr = mr * r;
    const mg = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
    mg.addColorStop(0, `rgba(42, 46, 42, ${ma})`);
    mg.addColorStop(0.6, `rgba(52, 56, 51, ${ma * 0.55})`);
    mg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 36; i++) {
    const px = cx + (rng() - 0.5) * r * 1.8;
    const py = cy + (rng() - 0.5) * r * 1.8;
    const pr = (0.04 + rng() * 0.11) * r;
    ctx.fillStyle = `rgba(38, 42, 38, ${0.08 + rng() * 0.18})`;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Slight crescent vignette on bottom right edge
  const shade = ctx.createRadialGradient(
    cx - r * 0.3,
    cy - r * 0.35,
    r * 0.4,
    cx + r * 0.15,
    cy + r * 0.15,
    r * 1.2
  );
  shade.addColorStop(0, "rgba(0,0,0,0)");
  shade.addColorStop(1, "rgba(10, 14, 12, 0.45)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, size, size);
  ctx.restore();

  return c;
}

function drawShojiWindow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  warmth = 0.88
) {
  ctx.save();
  // Soft warm glow behind window
  ctx.shadowColor = `rgba(255, 222, 165, ${0.55 * warmth})`;
  ctx.shadowBlur = Math.max(8, w * 0.6);
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, `rgba(242, 232, 198, ${warmth})`);
  g.addColorStop(1, `rgba(208, 192, 152, ${warmth * 0.9})`);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.shadowBlur = 0;

  // Delicate wood lattice mullions
  ctx.strokeStyle = "rgba(42, 34, 24, 0.42)";
  ctx.lineWidth = Math.max(0.8, w * 0.03);
  const cols = w > 30 ? 3 : 2;
  const rows = h > 36 ? 4 : 2;
  for (let i = 1; i < cols; i++) {
    const lx = x + (w * i) / cols;
    ctx.beginPath();
    ctx.moveTo(lx, y);
    ctx.lineTo(lx, y + h);
    ctx.stroke();
  }
  for (let j = 1; j < rows; j++) {
    const ly = y + (h * j) / rows;
    ctx.beginPath();
    ctx.moveTo(x, ly);
    ctx.lineTo(x + w, ly);
    ctx.stroke();
  }
  ctx.restore();
}

function drawRoof(
  ctx: CanvasRenderingContext2D,
  cx: number,
  topY: number,
  topW: number,
  botW: number,
  h: number,
  curveDip: number,
  flipColor = false
) {
  ctx.save();
  // Roof silhouette with upturned Japanese eaves
  ctx.beginPath();
  ctx.moveTo(cx - topW * 0.5, topY);
  ctx.quadraticCurveTo(cx, topY + h * 0.04, cx + topW * 0.5, topY);
  ctx.quadraticCurveTo(
    cx + topW * 0.5 + (botW - topW) * 0.22,
    topY + h * 0.72,
    cx + botW * 0.5,
    topY + h - curveDip
  );
  ctx.quadraticCurveTo(cx, topY + h + curveDip * 0.35, cx - botW * 0.5, topY + h - curveDip);
  ctx.quadraticCurveTo(
    cx - topW * 0.5 - (botW - topW) * 0.22,
    topY + h * 0.72,
    cx - topW * 0.5,
    topY
  );
  ctx.closePath();

  const rg = ctx.createLinearGradient(cx, topY, cx, topY + h);
  if (flipColor) {
    rg.addColorStop(0, "#1c2624");
    rg.addColorStop(0.65, "#151d1b");
    rg.addColorStop(1, "#0d1312");
  } else {
    rg.addColorStop(0, "#24302d");
    rg.addColorStop(0.6, "#18211f");
    rg.addColorStop(1, "#0e1513");
  }
  ctx.fillStyle = rg;
  ctx.fill();

  // Subtle moonlight rim along bottom eaves
  ctx.strokeStyle = "rgba(185, 200, 188, 0.16)";
  ctx.lineWidth = Math.max(1, h * 0.025);
  ctx.beginPath();
  ctx.moveTo(cx - botW * 0.5, topY + h - curveDip);
  ctx.quadraticCurveTo(cx, topY + h + curveDip * 0.35, cx + botW * 0.5, topY + h - curveDip);
  ctx.stroke();

  // Tile ridge lines
  ctx.strokeStyle = "rgba(255,255,255,0.03)";
  ctx.lineWidth = 1;
  const ridges = 14;
  for (let i = 1; i < ridges; i++) {
    const t = i / ridges;
    const x1 = cx - topW * 0.48 + topW * 0.96 * t;
    const x2 = cx - botW * 0.48 + botW * 0.96 * t;
    ctx.beginPath();
    ctx.moveTo(x1, topY + h * 0.05);
    ctx.lineTo(x2, topY + h - curveDip * 0.6);
    ctx.stroke();
  }
  ctx.restore();
}

function drawBlossomTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  seed: number,
  flip = 1
) {
  const rng = createRng(seed);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * flip, scale);

  // Trunk & sweeping branches
  ctx.strokeStyle = "#191514";
  ctx.lineCap = "round";
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(0, 90);
  ctx.quadraticCurveTo(-8, 25, 14, -18);
  ctx.stroke();

  const branches = [
    [10, -10, -45, -45, -95, -52, 6],
    [12, -16, 42, -55, 88, -68, 5.5],
    [6, -5, 0, -52, -18, -96, 5],
    [-25, -34, -56, -70, -78, -92, 4],
    [35, -42, 68, -32, 108, -28, 3.8],
  ];
  for (const [x1, y1, cx1, cy1, x2, y2, lw] of branches) {
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx1, cy1, x2, y2);
    ctx.stroke();
  }

  // Soft blossom clusters
  const hubs = [
    [-85, -52, 42],
    [-48, -72, 46],
    [-12, -92, 40],
    [36, -76, 48],
    [82, -64, 44],
    [98, -28, 34],
    [0, -48, 38],
    [-42, -32, 32],
    [52, -40, 32],
  ];
  for (const [hx, hy, hr] of hubs) {
    for (let i = 0; i < 16; i++) {
      const a = rng() * Math.PI * 2;
      const d = rng() * hr;
      const bx = hx + Math.cos(a) * d;
      const by = hy + Math.sin(a) * d * 0.65;
      const br = 3 + rng() * 6.5;
      const pick = rng();
      ctx.fillStyle =
        pick > 0.65
          ? "rgba(224, 186, 178, 0.56)"
          : pick > 0.3
            ? "rgba(182, 134, 128, 0.48)"
            : "rgba(130, 90, 88, 0.45)";
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawToroLantern(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  flicker: number
) {
  ctx.save();
  ctx.translate(x, y);

  // Volumetric warm halo
  const haloR = s * 4.2;
  const hg = ctx.createRadialGradient(0, -s * 0.9, s * 0.15, 0, -s * 0.9, haloR);
  hg.addColorStop(0, `rgba(255, 224, 165, ${0.42 * flicker})`);
  hg.addColorStop(0.35, `rgba(220, 172, 108, ${0.15 * flicker})`);
  hg.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.arc(0, -s * 0.9, haloR, 0, Math.PI * 2);
  ctx.fill();

  // Pillar post
  ctx.fillStyle = "#161413";
  ctx.fillRect(-s * 0.18, -s * 0.3, s * 0.36, s * 2.2);

  // Pedestal shelf
  ctx.fillStyle = "#1e1c1a";
  ctx.fillRect(-s * 0.58, -s * 0.42, s * 1.16, s * 0.2);

  // Glowing firebox
  ctx.fillStyle = "#131211";
  ctx.fillRect(-s * 0.44, -s * 1.32, s * 0.88, s * 0.92);
  ctx.fillStyle = `rgba(248, 229, 180, ${0.88 * flicker})`;
  ctx.fillRect(-s * 0.3, -s * 1.2, s * 0.6, s * 0.68);
  // Center vertical bar
  ctx.fillStyle = "#161413";
  ctx.fillRect(-s * 0.04, -s * 1.2, s * 0.08, s * 0.68);

  // Curved lantern cap
  ctx.fillStyle = "#1b1c19";
  ctx.beginPath();
  ctx.moveTo(-s * 0.82, -s * 1.28);
  ctx.quadraticCurveTo(0, -s * 1.9, s * 0.82, -s * 1.28);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(-s * 0.14, -s * 1.82, s * 0.28, s * 0.2);

  ctx.restore();
}

function drawToriiGate(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  span: number,
  height: number
) {
  ctx.save();
  const pillarX = span * 0.36;
  const pillarW = Math.max(10, span * 0.042);
  const topY = baseY - height;
  const nukiY = topY + height * 0.27;
  const midY = topY + height * 0.11;

  // Pillars (dark lacquered crimson with moonlight rim)
  for (const dir of [-1, 1]) {
    const px = cx + dir * pillarX;
    const pg = ctx.createLinearGradient(px - pillarW / 2, 0, px + pillarW / 2, 0);
    pg.addColorStop(0, "#2c0606");
    pg.addColorStop(0.32, "#6c1514");
    pg.addColorStop(0.55, "#4c0c0b");
    pg.addColorStop(1, "#1c0404");
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.moveTo(px - pillarW * 0.48, topY + height * 0.04);
    ctx.lineTo(px + pillarW * 0.48, topY + height * 0.04);
    ctx.lineTo(px + pillarW * 0.56, baseY);
    ctx.lineTo(px - pillarW * 0.56, baseY);
    ctx.closePath();
    ctx.fill();

    // Olive-brass collar / bracket right at the beam junction
    const collarW = pillarW * 1.48;
    const collarH = height * 0.088;
    const cg = ctx.createLinearGradient(px - collarW / 2, 0, px + collarW / 2, 0);
    cg.addColorStop(0, "#4c4a33");
    cg.addColorStop(0.42, "#a39f72");
    cg.addColorStop(0.75, "#6b694a");
    cg.addColorStop(1, "#353322");
    ctx.fillStyle = cg;
    ctx.fillRect(px - collarW / 2, topY + height * 0.055, collarW, collarH);
    ctx.fillRect(px - collarW * 0.44, topY + height * 0.025, collarW * 0.88, collarH * 0.42);
    ctx.fillRect(px - collarW * 0.46, topY + height * 0.21, collarW * 0.92, collarH * 0.42);
    // Decorative lower brass ring
    ctx.fillRect(px - pillarW * 0.58, nukiY + pillarW * 0.85, pillarW * 1.16, collarH * 0.24);
  }

  // Lower horizontal crossbeam (nuki)
  const nukiW = span * 0.88;
  const nukiH = Math.max(8, height * 0.068);
  const ng = ctx.createLinearGradient(0, nukiY, 0, nukiY + nukiH);
  ng.addColorStop(0, "#751715");
  ng.addColorStop(0.45, "#4f0e0d");
  ng.addColorStop(1, "#1e0505");
  ctx.fillStyle = ng;
  ctx.fillRect(cx - nukiW / 2, nukiY, nukiW, nukiH);

  // Subtle moonlight top bevel on nuki
  ctx.fillStyle = "rgba(255, 200, 190, 0.14)";
  ctx.fillRect(cx - nukiW / 2, nukiY, nukiW, Math.max(1.5, nukiH * 0.14));

  // Central strut / nameplate (gakuzuka)
  const strutW = pillarW * 1.05;
  ctx.fillStyle = "#3a0909";
  ctx.fillRect(cx - strutW / 2, topY + height * 0.06, strutW, nukiY - topY);
  ctx.fillStyle = "#180404";
  ctx.fillRect(cx - strutW * 0.36, topY + height * 0.08, strutW * 0.72, (nukiY - topY) * 0.75);

  // Secondary curved beam (shimagi)
  const shimW = span * 1.04;
  ctx.beginPath();
  ctx.moveTo(cx - shimW * 0.48, topY - height * 0.01);
  ctx.quadraticCurveTo(cx, midY - height * 0.02, cx + shimW * 0.48, topY - height * 0.01);
  ctx.lineTo(cx + shimW * 0.46, topY + height * 0.05);
  ctx.quadraticCurveTo(cx, midY + height * 0.055, cx - shimW * 0.46, topY + height * 0.05);
  ctx.closePath();
  const sg = ctx.createLinearGradient(0, topY, 0, midY + height * 0.05);
  sg.addColorStop(0, "#7f1b18");
  sg.addColorStop(0.6, "#4d0d0c");
  sg.addColorStop(1, "#200505");
  ctx.fillStyle = sg;
  ctx.fill();

  // Top upturned curved cap beam (kasagi)
  const kasW = span * 1.12;
  ctx.beginPath();
  ctx.moveTo(cx - kasW * 0.5, topY - height * 0.065);
  ctx.quadraticCurveTo(cx, midY - height * 0.085, cx + kasW * 0.5, topY - height * 0.065);
  ctx.lineTo(cx + kasW * 0.48, topY - height * 0.005);
  ctx.quadraticCurveTo(cx, midY - height * 0.015, cx - kasW * 0.48, topY - height * 0.005);
  ctx.closePath();
  const kg = ctx.createLinearGradient(0, topY - height * 0.065, 0, midY);
  kg.addColorStop(0, "#1d1413");
  kg.addColorStop(0.42, "#5e1513");
  kg.addColorStop(1, "#2b0707");
  ctx.fillStyle = kg;
  ctx.fill();

  // Top ridge highlight
  ctx.strokeStyle = "rgba(210, 165, 160, 0.24)";
  ctx.lineWidth = Math.max(1.2, height * 0.008);
  ctx.beginPath();
  ctx.moveTo(cx - kasW * 0.5, topY - height * 0.065);
  ctx.quadraticCurveTo(cx, midY - height * 0.085, cx + kasW * 0.5, topY - height * 0.065);
  ctx.stroke();

  ctx.restore();
}

export function ShrineScene({ word = "ARYAN" }: { word?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rng = createRng(1337);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const moonCanvas = buildMoonCanvas(360);

    // Pre-seed particles, rain, maple leaves, grass blades
    const spores: Particle[] = Array.from({ length: 65 }, () => ({
      x: rng(),
      y: rng(),
      r: 0.9 + rng() * 2.4,
      vx: (rng() - 0.5) * 0.012,
      vy: -0.008 - rng() * 0.018,
      a: 0.2 + rng() * 0.65,
      phase: rng() * Math.PI * 2,
    }));

    const rain: RainDrop[] = Array.from({ length: 85 }, () => ({
      x: rng(),
      y: rng(),
      len: 18 + rng() * 34,
      speed: 0.65 + rng() * 0.75,
      a: 0.06 + rng() * 0.14,
    }));

    const leafColors = ["#a81c19", "#c72822", "#831412", "#b34b1e", "#691010"];
    const driftingLeaves: MapleLeaf[] = Array.from({ length: 14 }, () => ({
      x: rng(),
      y: rng(),
      size: 6 + rng() * 8,
      rot: rng() * Math.PI * 2,
      vRot: (rng() - 0.5) * 1.4,
      vx: -0.015 + rng() * 0.03,
      vy: 0.018 + rng() * 0.032,
      sway: rng() * Math.PI * 2,
      color: leafColors[Math.floor(rng() * leafColors.length)],
    }));

    // Foreground right maple cluster
    const fgMapleLeaves = Array.from({ length: 46 }, () => ({
      dx: (rng() - 0.15) * 0.28,
      dy: (rng() - 0.5) * 0.36,
      size: 11 + rng() * 19,
      rot: rng() * Math.PI * 2,
      color: leafColors[Math.floor(rng() * leafColors.length)],
    }));

    // Grass hills blades (left and right mounds)
    const grassColors = ["#2d351d", "#3d4726", "#4f5932", "#656e40", "#7c844f"];
    const buildBlades = (count: number): Blade[] =>
      Array.from({ length: count }, () => ({
        x: rng(),
        yOffset: rng(),
        h: 28 + rng() * 68,
        lean: (rng() - 0.5) * 32,
        phase: rng() * Math.PI * 2,
        color: grassColors[Math.floor(rng() * grassColors.length)],
        w: 1.4 + rng() * 2.4,
      }));
    const leftBlades = buildBlades(220);
    const rightBlades = buildBlades(190);

    // Distant forest pine silhouette heights
    const pines = Array.from({ length: 90 }, (_, i) => ({
      x: i / 89,
      h: 0.07 + rng() * 0.12,
      w: 0.012 + rng() * 0.016,
    }));

    let smoothScroll = 0;
    let targetScroll = 0;
    let mouseX = 0;
    let mouseY = 0;
    let smoothMx = 0;
    let smoothMy = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.min(1, Math.max(0, window.scrollY / max));
    };

    const onMouse = (e: MouseEvent) => {
      mouseX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      mouseY = (e.clientY / Math.max(1, height) - 0.5) * 2;
    };

    resize();
    onScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouse, { passive: true });

    let raf = 0;
    let lastT = performance.now();

    const drawGrassMound = (
      side: "left" | "right",
      baseY: number,
      moundH: number,
      blades: Blade[],
      t: number,
      shiftX: number
    ) => {
      const isLeft = side === "left";
      ctx.save();
      ctx.beginPath();
      if (isLeft) {
        ctx.moveTo(-60 + shiftX, height + 60);
        ctx.lineTo(-60 + shiftX, baseY - moundH * 0.55);
        ctx.quadraticCurveTo(
          width * 0.19 + shiftX,
          baseY - moundH * 1.15,
          width * 0.44 + shiftX,
          height + 60
        );
      } else {
        ctx.moveTo(width + 60 + shiftX, height + 60);
        ctx.lineTo(width + 60 + shiftX, baseY - moundH * 0.72);
        ctx.quadraticCurveTo(
          width * 0.76 + shiftX,
          baseY - moundH * 0.96,
          width * 0.58 + shiftX,
          height + 60
        );
      }
      ctx.closePath();

      const gg = ctx.createLinearGradient(0, baseY - moundH, 0, height);
      gg.addColorStop(0, "#3a4126");
      gg.addColorStop(0.5, "#1f2414");
      gg.addColorStop(1, "#0d1109");
      ctx.fillStyle = gg;
      ctx.fill();

      // Individual swaying grass blades
      ctx.lineCap = "round";
      for (const b of blades) {
        const u = b.x;
        let bx: number;
        let by: number;
        if (isLeft) {
          bx = -20 + u * width * 0.44 + shiftX;
          const arch = Math.sin(Math.min(1, u) * Math.PI * 0.92);
          by = baseY - moundH * arch * 0.96 + b.yOffset * moundH * 0.72;
        } else {
          bx = width * 0.62 + u * (width * 0.42) + shiftX;
          const arch = Math.sin(Math.min(1, 1 - u * 0.55) * Math.PI * 0.65);
          by = baseY - moundH * arch * 0.85 + b.yOffset * moundH * 0.68;
        }
        const sway = Math.sin(t * 1.4 + b.phase) * 5;
        ctx.strokeStyle = b.color;
        ctx.lineWidth = b.w;
        ctx.beginPath();
        ctx.moveTo(bx, by + 8);
        ctx.quadraticCurveTo(bx + b.lean * 0.45 + sway * 0.5, by - b.h * 0.5, bx + b.lean + sway, by - b.h);
        ctx.stroke();
      }
      ctx.restore();
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      const t = now * 0.001;

      smoothScroll += (targetScroll - smoothScroll) * 0.085;
      smoothMx += (mouseX - smoothMx) * 0.06;
      smoothMy += (mouseY - smoothMy) * 0.06;

      const p = smoothScroll; // 0 = hero, 1 = footer
      const cx = width * 0.5;

      // 1. Night sky & subtle emerald mist gradient
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, "#050a08");
      sky.addColorStop(0.4, "#0b1410");
      sky.addColorStop(0.75, "#0d1612");
      sky.addColorStop(1, "#080d0a");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // Subtle atmospheric glow behind temple
      const mist = ctx.createRadialGradient(
        cx,
        height * (0.48 - p * 0.05),
        width * 0.05,
        cx,
        height * 0.52,
        width * 0.58
      );
      mist.addColorStop(0, "rgba(182, 166, 134, 0.11)");
      mist.addColorStop(0.5, "rgba(38, 54, 46, 0.10)");
      mist.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = mist;
      ctx.fillRect(0, 0, width, height);

      // 2. Full Moon (upper right, slow parallax)
      const moonScale = Math.min(width, height) * 0.34 * (1 + p * 0.12);
      const moonX = width * 0.695 - smoothMx * 10 - p * 12;
      const moonY = height * 0.19 - smoothMy * 8 - p * height * 0.06;
      ctx.drawImage(moonCanvas, moonX - moonScale / 2, moonY - moonScale / 2, moonScale, moonScale);

      // 3. Distant forest ridge silhouette
      ctx.save();
      ctx.fillStyle = "#08100c";
      const forestY = height * (0.56 + p * 0.08);
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (const tree of pines) {
        const tx = tree.x * width;
        const th = tree.h * height;
        ctx.lineTo(tx - tree.w * width * 0.5, forestY);
        ctx.lineTo(tx, forestY - th);
        ctx.lineTo(tx + tree.w * width * 0.5, forestY);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 4. Camera-zoomed Japanese Temple / Pagoda
      const templeZoom = 1 + Math.pow(p, 1.05) * 0.85;
      const templeBaseY = height * (0.58 + p * 0.25);
      const templeX = cx - smoothMx * 16;
      const tUnit = Math.min(width * 0.001, height * 0.00138) * 1000 * templeZoom;

      ctx.save();
      ctx.translate(templeX, templeBaseY - smoothMy * 10);

      // Courtyard retaining wall
      const wallW = tUnit * 0.72;
      const wallH = tUnit * 0.35;
      const wg = ctx.createLinearGradient(0, -wallH * 0.12, 0, wallH);
      wg.addColorStop(0, "#1d2421");
      wg.addColorStop(1, "#0d1210");
      ctx.fillStyle = wg;
      ctx.fillRect(-wallW / 2, -wallH * 0.05, wallW, wallH);

      // Main hall lower body
      const bodyW = tUnit * 0.44;
      const bodyH = tUnit * 0.16;
      ctx.fillStyle = "#191c1a";
      ctx.fillRect(-bodyW / 2, -bodyH, bodyW, bodyH);

      // Warm glowing door bay light spill onto stairs
      const doorGlow = ctx.createRadialGradient(0, -bodyH * 0.25, tUnit * 0.01, 0, -bodyH * 0.1, tUnit * 0.24);
      doorGlow.addColorStop(0, "rgba(255, 200, 128, 0.26)");
      doorGlow.addColorStop(0.5, "rgba(180, 118, 66, 0.10)");
      doorGlow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = doorGlow;
      ctx.fillRect(-tUnit * 0.28, -tUnit * 0.28, tUnit * 0.56, tUnit * 0.46);

      // Lower-story shoji windows
      const winCount = 8;
      const spanW = bodyW * 0.88;
      const stepW = spanW / winCount;
      for (let i = 0; i < winCount; i++) {
        const wx = -spanW / 2 + i * stepW + stepW * 0.22;
        const ww = stepW * 0.52;
        const wh = bodyH * 0.56;
        const isCenter = i === 3 || i === 4;
        drawShojiWindow(ctx, wx, -bodyH * 0.72, ww, wh, isCenter ? 0.94 : 0.76);
      }

      // Lower grand curved roof
      drawRoof(ctx, 0, -bodyH - tUnit * 0.088, tUnit * 0.32, tUnit * 0.54, tUnit * 0.095, tUnit * 0.018);

      // Second story body
      const s2W = tUnit * 0.25;
      const s2H = tUnit * 0.11;
      const s2BaseY = -bodyH - tUnit * 0.072;
      ctx.fillStyle = "#161b19";
      ctx.fillRect(-s2W / 2, s2BaseY - s2H, s2W, s2H);

      // Upper shoji windows (3 glowing clusters)
      const uWinW = s2W * 0.14;
      const uWinH = s2H * 0.48;
      drawShojiWindow(ctx, -s2W * 0.36, s2BaseY - s2H * 0.62, uWinW, uWinH, 0.82);
      drawShojiWindow(ctx, -uWinW / 2, s2BaseY - s2H * 0.62, uWinW, uWinH, 0.92);
      drawShojiWindow(ctx, s2W * 0.36 - uWinW, s2BaseY - s2H * 0.62, uWinW, uWinH, 0.82);

      // Upper pagoda sweeping roof
      drawRoof(
        ctx,
        0,
        s2BaseY - s2H - tUnit * 0.115,
        tUnit * 0.21,
        tUnit * 0.42,
        tUnit * 0.13,
        tUnit * 0.025,
        true
      );
      ctx.restore();

      // 5. Perspective Stone Staircase (rising from bottom center toward temple doorway)
      const stairTopY = templeBaseY + tUnit * 0.02;
      const stairBotY = height + 40;
      const stairTopW = tUnit * 0.175;
      const stairBotW = Math.max(width * 0.38, tUnit * 0.56);
      const stairX = cx - smoothMx * 18;

      ctx.save();
      // Stair slab base
      ctx.beginPath();
      ctx.moveTo(stairX - stairTopW / 2, stairTopY);
      ctx.lineTo(stairX + stairTopW / 2, stairTopY);
      ctx.lineTo(stairX + stairBotW / 2, stairBotY);
      ctx.lineTo(stairX - stairBotW / 2, stairBotY);
      ctx.closePath();
      const stairGrad = ctx.createLinearGradient(0, stairTopY, 0, stairBotY);
      stairGrad.addColorStop(0, "#1c201e");
      stairGrad.addColorStop(0.45, "#151917");
      stairGrad.addColorStop(1, "#0b0e0d");
      ctx.fillStyle = stairGrad;
      ctx.fill();

      // Individual perspective stone steps
      const steps = 22;
      for (let i = 0; i < steps; i++) {
        const k1 = Math.pow(i / steps, 1.35);
        const k2 = Math.pow((i + 1) / steps, 1.35);
        const sy1 = stairTopY + (stairBotY - stairTopY) * k1;
        const sy2 = stairTopY + (stairBotY - stairTopY) * k2;
        const w1 = stairTopW + (stairBotW - stairTopW) * k1;
        const w2 = stairTopW + (stairBotW - stairTopW) * k2;
        const stepLit = 0.04 + (1 - k1) * 0.08;
        ctx.fillStyle = `rgba(215, 222, 208, ${stepLit})`;
        ctx.beginPath();
        ctx.moveTo(stairX - w1 / 2, sy1);
        ctx.lineTo(stairX + w1 / 2, sy1);
        ctx.lineTo(stairX + w2 / 2, sy1 + (sy2 - sy1) * 0.25);
        ctx.lineTo(stairX - w2 / 2, sy1 + (sy2 - sy1) * 0.25);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = "rgba(0,0,0,0.45)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(stairX - w1 / 2, sy1);
        ctx.lineTo(stairX + w1 / 2, sy1);
        ctx.stroke();
      }
      ctx.restore();

      // 6. Flanking Cherry Blossom Trees & Glowing Toro Lanterns
      const flicker = prefersReduced ? 1 : 0.94 + Math.sin(t * 3.1) * 0.06;
      const blossomScale = (Math.min(width, height) / 860) * (1 + p * 0.6);
      const blossomAlpha = Math.max(0, 1 - Math.max(0, p - 0.72) * 3.5);
      if (blossomAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = blossomAlpha;
        drawBlossomTree(
          ctx,
          cx - tUnit * 0.34 - smoothMx * 22,
          templeBaseY + tUnit * 0.16,
          blossomScale * 0.95,
          101,
          1
        );
        drawBlossomTree(
          ctx,
          cx + tUnit * 0.28 - smoothMx * 22,
          templeBaseY + tUnit * 0.16,
          blossomScale * 0.9,
          202,
          -1
        );
        ctx.restore();
      }

      // Upper pair of lanterns flanking the stairs
      const lanternScaleU = Math.max(8, tUnit * 0.022);
      drawToroLantern(ctx, stairX - stairTopW * 0.74, stairTopY + tUnit * 0.03, lanternScaleU, flicker);
      drawToroLantern(ctx, stairX + stairTopW * 0.74, stairTopY + tUnit * 0.03, lanternScaleU, flicker * 0.98);

      // Lower pair of lanterns (approach viewer faster)
      const lowerLScale = Math.max(11, tUnit * 0.028 * (1 + p * 0.25));
      if (p < 0.8) {
        const lowerLY = stairTopY + (stairBotY - stairTopY) * 0.36;
        const lowerLW = stairTopW + (stairBotW - stairTopW) * 0.36;
        drawToroLantern(ctx, stairX - lowerLW * 0.62, lowerLY, lowerLScale, flicker * 0.97);
        drawToroLantern(ctx, stairX + lowerLW * 0.62, lowerLY, lowerLScale, flicker);
      }

      // 7. GIANT MONOLITHIC "ARYAN" WORDMARK (RIGHT BEHIND THE TORII GATE & GRASS HILLS!)
      const wordAlpha = Math.max(0, 1 - Math.max(0, p - 0.04) * 5.2);
      if (wordAlpha > 0.01) {
        const wordScale = 1 + p * 0.35;
        const wordY = height * (0.76 + p * 0.16);
        const fontSize = Math.min(width * 0.21, height * 0.37) * wordScale;
        ctx.save();
        ctx.globalAlpha = wordAlpha * 0.92;
        ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const wgText = ctx.createLinearGradient(0, wordY - fontSize * 0.45, 0, wordY + fontSize * 0.45);
        wgText.addColorStop(0, "#d6dcd0");
        wgText.addColorStop(0.6, "#b4beae");
        wgText.addColorStop(1, "#798273");
        ctx.fillStyle = wgText;
        const chars = word.toUpperCase().split("");
        const spread = width * 0.8 * wordScale;
        chars.forEach((ch, idx) => {
          const offset = chars.length === 1 ? 0 : idx / (chars.length - 1) - 0.5;
          const x = cx + offset * spread - smoothMx * 24;
          ctx.fillText(ch, x, wordY - smoothMy * 10);
        });
        ctx.restore();
      }

      // 8. HERO CRIMSON TORII GATE (passes right in front of the letters, zooms past camera on scroll!)
      const gateProgress = Math.min(1.4, p * 1.48);
      const gateScale = 1 + Math.pow(gateProgress, 1.32) * 1.55;
      const gateAlpha = Math.max(0, 1 - Math.max(0, p - 0.72) * 3.8);
      if (gateAlpha > 0.01) {
        const gateSpan = Math.min(width * 0.58, height * 0.92) * gateScale;
        const gateHeight = Math.min(height * 0.54, width * 0.36) * gateScale;
        const gateBaseY = height * (0.98 + gateProgress * 0.48);
        ctx.save();
        ctx.globalAlpha = gateAlpha;
        drawToriiGate(ctx, cx - smoothMx * 32, gateBaseY - smoothMy * 14, gateSpan, gateHeight);
        ctx.restore();
      }

      // 9. Foreground Grassy Hills (swaying gently, fade cleanly past hero)
      const hillFade = Math.max(0, 1 - Math.max(0, p - 0.07) * 5.0);
      if (hillFade > 0.01) {
        const hillSink = p * height * 0.62;
        const moundBaseY = height * 0.97 + hillSink;
        ctx.save();
        ctx.globalAlpha = hillFade;
        drawGrassMound("left", moundBaseY, height * 0.26, leftBlades, prefersReduced ? 0 : t, -smoothMx * 42);
        drawGrassMound("right", moundBaseY + 10, height * 0.21, rightBlades, prefersReduced ? 0 : t, -smoothMx * 38);
        ctx.restore();
      }

      // 10. Foreground Crimson Japanese Maple Branch (right lower edge)
      const mapleAlpha = Math.max(0, 1 - Math.max(0, p - 0.14) * 3.0);
      if (mapleAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = mapleAlpha;
        const branchX = width * 0.94 - smoothMx * 46;
        const branchY = height * 0.8 + p * height * 0.28;
        ctx.strokeStyle = "#1c1210";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(width + 20, branchY + 80);
        ctx.quadraticCurveTo(branchX - 40, branchY + 20, branchX - 110, branchY - 70);
        ctx.stroke();

        for (const leaf of fgMapleLeaves) {
          const sway = prefersReduced ? 0 : Math.sin(t * 1.3 + leaf.rot) * 4;
          drawMapleLeaf(
            ctx,
            branchX + leaf.dx * width + sway,
            branchY + leaf.dy * height,
            leaf.size,
            leaf.rot + sway * 0.02,
            leaf.color,
            0.92
          );
        }
        ctx.restore();
      }

      // 11. Atmospheric Rain Streaks
      ctx.save();
      ctx.strokeStyle = "rgba(215, 228, 222, 0.24)";
      ctx.lineWidth = 1;
      for (const r of rain) {
        if (!prefersReduced) {
          r.y += r.speed * dt * 1.45;
          r.x -= r.speed * dt * 0.14;
          if (r.y > 1.1) {
            r.y = -0.1;
            r.x = rng();
          }
          if (r.x < -0.1) r.x += 1.2;
        }
        const rx = r.x * width;
        const ry = r.y * height;
        ctx.globalAlpha = r.a;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - r.len * 0.16, ry + r.len);
        ctx.stroke();
      }
      ctx.restore();

      // 12. Glowing Floating Spores / Fireflies
      ctx.save();
      for (const sp of spores) {
        if (!prefersReduced) {
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          if (sp.y < -0.05) {
            sp.y = 1.05;
            sp.x = rng();
          }
          if (sp.x < -0.05) sp.x = 1.05;
          if (sp.x > 1.05) sp.x = -0.05;
        }
        const pulse = prefersReduced ? 1 : 0.65 + 0.35 * Math.sin(t * 2.2 + sp.phase);
        const sx = sp.x * width;
        const sy = sp.y * height;
        ctx.globalAlpha = sp.a * pulse;
        ctx.fillStyle = "#e6ebdc";
        ctx.beginPath();
        ctx.arc(sx, sy, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 13. Drifting Autumn Maple Leaves
      for (const lf of driftingLeaves) {
        if (!prefersReduced) {
          lf.y += lf.vy * dt;
          lf.x += (lf.vx + Math.sin(t + lf.sway) * 0.018) * dt;
          lf.rot += lf.vRot * dt;
          if (lf.y > 1.08) {
            lf.y = -0.08;
            lf.x = rng();
          }
          if (lf.x < -0.08) lf.x = 1.08;
          if (lf.x > 1.08) lf.x = -0.08;
        }
        drawMapleLeaf(ctx, lf.x * width, lf.y * height, lf.size, lf.rot, lf.color, 0.78);
      }

      // 14. Scroll-adaptive atmospheric darkening veil for crisp readability
      const scrollVeil = Math.min(0.56, Math.max(0, (p - 0.06) * 2.2) * 0.56);
      if (scrollVeil > 0.01) {
        ctx.fillStyle = `rgba(4, 9, 7, ${scrollVeil})`;
        ctx.fillRect(0, 0, width, height);
      }

      // Soft radial vignette (stronger around Hero left copy for crisp legibility)
      const vg = ctx.createRadialGradient(cx, height * 0.46, height * 0.16, cx, height * 0.5, width * 0.78);
      vg.addColorStop(0, "rgba(5, 9, 7, 0.12)");
      vg.addColorStop(1, "rgba(3, 6, 5, 0.58)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, width, height);

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouse);
    };
  }, [word]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
