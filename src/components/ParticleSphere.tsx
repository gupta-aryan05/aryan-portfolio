import { useEffect, useRef, useState } from "react";

interface OrbParticle {
  // Target spherical coordinates
  bx: number;
  by: number;
  bz: number;
  // Current dynamic position (unit sphere space)
  x: number;
  y: number;
  z: number;
  // Velocity for spring-back & pulse physics
  vx: number;
  vy: number;
  vz: number;
  // Visual traits
  size: number;
  hue: number; // 0 = pale champagne, 0.5 = warm gold, 1 = deep amber/copper
  phase: number;
  isCore: boolean;
  isDrift: boolean;
}

type OrbMode = "core" | "orbit" | "scatter";

function createRng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function ParticleSphere() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<OrbMode>("core");
  const pulseRef = useRef(0);
  const [mode, setMode] = useState<OrbMode>("core");

  const handleToggle = () => {
    const order: OrbMode[] = ["core", "orbit", "scatter"];
    const next = order[(order.indexOf(modeRef.current) + 1) % order.length];
    modeRef.current = next;
    setMode(next);
    pulseRef.current = 1.0;
  };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rng = createRng(2026);

    const particles: OrbParticle[] = [];

    // 1. Fibonacci Sphere Shell (crisp dotted 3D globe matching motion.dev)
    const shellCount = 1650;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < shellCount; i++) {
      const y = 1 - (i / (shellCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const jitter = 1 + (rng() - 0.5) * 0.032;
      const x = Math.cos(theta) * radiusAtY * jitter;
      const z = Math.sin(theta) * radiusAtY * jitter;
      const py = y * jitter;

      particles.push({
        bx: x,
        by: py,
        bz: z,
        x,
        y: py,
        z,
        vx: 0,
        vy: 0,
        vz: 0,
        size: 0.72 + rng() * 0.95,
        hue: rng(),
        phase: rng() * Math.PI * 2,
        isCore: false,
        isDrift: false,
      });
    }

    // 2. Signature Diagonal / Equatorial Luminous Energy Band slicing through the center
    const coreCount = 920;
    for (let i = 0; i < coreCount; i++) {
      const u = (rng() - 0.5) * 1.12; // horizontal length across core
      const v = (rng() - 0.5) * 0.22; // crisp ribbon thickness
      const w = (rng() - 0.5) * 0.26; // depth volume
      // Slight diagonal slant + gentle shear so it feels kinetic like motion.dev
      const slant = u * 0.06;
      const x = u;
      const y = v * (1 - Math.abs(u) * 0.28) - slant;
      const z = w * (1 - Math.abs(u) * 0.18);

      particles.push({
        bx: x,
        by: y,
        bz: z,
        x,
        y,
        z,
        vx: 0,
        vy: 0,
        vz: 0,
        size: 0.8 + rng() * 1.25,
        hue: rng() * 0.65,
        phase: rng() * Math.PI * 2,
        isCore: true,
        isDrift: false,
      });
    }

    // 3. Outer Stardust Halo dispersing off the rim (top-left & bottom)
    const driftCount = 310;
    for (let i = 0; i < driftCount; i++) {
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      const r = 1.02 + Math.pow(rng(), 1.6) * 0.42;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.cos(phi);
      const z = r * Math.sin(phi) * Math.sin(theta);

      particles.push({
        bx: x,
        by: y,
        bz: z,
        x,
        y,
        z,
        vx: 0,
        vy: 0,
        vz: 0,
        size: 0.55 + rng() * 0.85,
        hue: rng(),
        phase: rng() * Math.PI * 2,
        isCore: false,
        isDrift: true,
      });
    }

    let width = 800;
    let height = 560;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(300, rect.width);
      height = Math.max(360, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    let mouseX = 0;
    let mouseY = 0;
    let pointerActive = false;
    let px = -9999;
    let py = -9999;
    let smoothMx = 0;
    let smoothMy = 0;

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      px = e.clientX - rect.left;
      py = e.clientY - rect.top;
      mouseX = ((px / Math.max(1, width)) - 0.5) * 2;
      mouseY = ((py / Math.max(1, height)) - 0.5) * 2;
      pointerActive = true;
    };

    const onLeave = () => {
      pointerActive = false;
      mouseX = 0;
      mouseY = 0;
    };

    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const rect = canvas.getBoundingClientRect();
      px = t.clientX - rect.left;
      py = t.clientY - rect.top;
      mouseX = ((px / Math.max(1, width)) - 0.5) * 2;
      mouseY = ((py / Math.max(1, height)) - 0.5) * 2;
      pointerActive = true;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    canvas.addEventListener("mousemove", onMove, { passive: true });
    canvas.addEventListener("mouseleave", onLeave);
    canvas.addEventListener("touchmove", onTouch, { passive: true });
    canvas.addEventListener("touchend", onLeave);

    let raf = 0;
    let lastT = performance.now();
    let visible = true;

    const frame = (now: number) => {
      if (!visible) {
        raf = 0;
        return;
      }
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      const t = now * 0.001;

      smoothMx += (mouseX - smoothMx) * 0.06;
      smoothMy += (mouseY - smoothMy) * 0.06;
      pulseRef.current *= 0.92;

      const cx = width * 0.5;
      const cy = height * 0.5;
      const orbR = Math.min(width * 0.31, height * 0.39);
      const focal = orbR * 3.1;

      // Pure obsidian background matching motion.dev aesthetic
      ctx.fillStyle = "#030404";
      ctx.fillRect(0, 0, width, height);

      // Extremely subtle warm radial aura right behind the sphere
      const aura = ctx.createRadialGradient(cx - orbR * 0.25, cy - orbR * 0.1, orbR * 0.1, cx, cy, orbR * 1.45);
      aura.addColorStop(0, "rgba(218, 165, 92, 0.08)");
      aura.addColorStop(0.55, "rgba(128, 72, 28, 0.035)");
      aura.addColorStop(1, "rgba(3, 4, 4, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      const spinY = (prefersReduced ? 0.35 : t * 0.22) + smoothMx * 0.55;
      const tiltX = -0.18 + smoothMy * 0.38;
      const cosY = Math.cos(spinY);
      const sinY = Math.sin(spinY);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);

      const curMode = modeRef.current;
      const burst = pulseRef.current * 0.28;

      // Draw particles sorted loosely via additive-like crisp warm alpha
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];

        // Compute target coordinate based on interactive mode
        let tx = pt.bx;
        let ty = pt.by;
        let tz = pt.bz;

        if (curMode === "orbit" && pt.isCore) {
          // Turn inner slash into a tilted Saturn-like kinetic energy ring
          const angle = Math.atan2(pt.bz, pt.bx) + t * 0.4;
          const ringR = 1.24 + (pt.hue - 0.5) * 0.24;
          tx = Math.cos(angle) * ringR;
          ty = pt.by * 0.35 + Math.sin(angle) * 0.2;
          tz = Math.sin(angle) * ringR;
        } else if (curMode === "scatter") {
          const expand = pt.isCore ? 1.55 : pt.isDrift ? 1.65 : 1.32;
          const wave = Math.sin(t * 1.4 + pt.phase) * 0.09;
          tx = pt.bx * (expand + wave);
          ty = pt.by * (expand - wave * 0.6);
          tz = pt.bz * (expand + wave * 0.5);
        }

        // Gentle organic breathing on outer halo & core shimmer
        if (!prefersReduced) {
          if (pt.isDrift) {
            const breathe = 1 + Math.sin(t * 0.9 + pt.phase) * 0.07;
            tx *= breathe;
            ty *= breathe;
            tz *= breathe;
          } else if (pt.isCore) {
            tx += Math.sin(t * 1.6 + pt.phase) * 0.025;
            ty += Math.cos(t * 1.3 + pt.phase) * 0.015;
          }
        }

        // Spring towards target
        const k = 4.2 * dt;
        pt.vx += (tx - pt.x) * k;
        pt.vy += (ty - pt.y) * k;
        pt.vz += (tz - pt.z) * k;

        if (burst > 0.005) {
          const len = Math.sqrt(pt.x * pt.x + pt.y * pt.y + pt.z * pt.z) || 1;
          pt.vx += (pt.x / len) * burst * dt * 4.5;
          pt.vy += (pt.y / len) * burst * dt * 4.5;
          pt.vz += (pt.z / len) * burst * dt * 4.5;
        }

        // Damping
        pt.vx *= 0.86;
        pt.vy *= 0.86;
        pt.vz *= 0.86;
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.z += pt.vz;

        // Apply 3D rotation (outer shell rotates gently; inner core stays slightly counter-aligned)
        let rx: number;
        let ry: number;
        let rz: number;
        if (pt.isCore && curMode === "core") {
          const coreCos = Math.cos(smoothMx * 0.32 + Math.sin(t * 0.25) * 0.14);
          const coreSin = Math.sin(smoothMx * 0.32 + Math.sin(t * 0.25) * 0.14);
          rx = pt.x * coreCos - pt.z * coreSin;
          const tz0 = pt.x * coreSin + pt.z * coreCos;
          ry = pt.y * cosX - tz0 * sinX;
          rz = pt.y * sinX + tz0 * cosX;
        } else {
          rx = pt.x * cosY - pt.z * sinY;
          const tz0 = pt.x * sinY + pt.z * cosY;
          ry = pt.y * cosX - tz0 * sinX;
          rz = pt.y * sinX + tz0 * cosX;
        }

        // Perspective projection
        const worldX = rx * orbR;
        const worldY = ry * orbR;
        const worldZ = rz * orbR;
        const scale = focal / (focal + worldZ + orbR * 0.5);
        let sx = cx + worldX * scale;
        let sy = cy + worldY * scale;

        // Interactive cursor magnetic dispersion
        if (pointerActive) {
          const dx = sx - px;
          const dy = sy - py;
          const d2 = dx * dx + dy * dy;
          const maxR = 115;
          if (d2 < maxR * maxR && d2 > 0.1) {
            const d = Math.sqrt(d2);
            const push = (1 - d / maxR) * 26;
            sx += (dx / d) * push;
            sy += (dy / d) * push;
          }
        }

        // Directional rim lighting matching motion.dev:
        // Bright champagne-gold on left/top rim, warm amber mid, deep copper fading to obsidian bottom-right
        let alpha: number;
        let rCol: number;
        let gCol: number;
        let bCol: number;

        if (pt.isCore) {
          const leftFade = Math.max(0.08, Math.min(1, 0.72 - rx * 0.65));
          const sparkle = prefersReduced ? 1 : 0.78 + 0.22 * Math.sin(t * 3.1 + pt.phase);
          alpha = leftFade * sparkle * (0.68 + (1 - rz) * 0.18);
          rCol = Math.round(252 - Math.max(0, rx) * 42);
          gCol = Math.round(220 - Math.max(0, rx) * 78);
          bCol = Math.round(162 - Math.max(0, rx) * 95);
        } else {
          // Rim intensity strongest around sphere edge (where |rz| is small) and on the left/top hemisphere
          const edge = Math.pow(Math.max(0, 1 - Math.abs(rz) * 0.88), 1.45);
          const dirLight = Math.max(0, -rx * 0.62 - ry * 0.56 + 0.35);
          const bottomAmber = Math.max(0, ry * 0.55 - rx * 0.18);
          const frontSide = rz < 0.1 ? 1.0 : 0.42;

          alpha = Math.min(
            0.96,
            (edge * 0.72 + dirLight * 0.42 + bottomAmber * 0.22) * frontSide * (pt.isDrift ? 0.52 : 0.92)
          );
          if (alpha < 0.045) continue;

          // Color ramp: pale champagne gold -> warm amber -> burnt copper
          const warm = Math.min(1, Math.max(0, 0.25 + pt.hue * 0.35 + (rx * 0.35 + ry * 0.45)));
          rCol = Math.round(250 - warm * 46);
          gCol = Math.round(234 - warm * 108);
          bCol = Math.round(196 - warm * 136);
        }

        const pSize = pt.size * scale * (pt.isCore ? 1.08 : 0.92);
        ctx.fillStyle = `rgba(${rCol},${gCol},${bCol},${alpha.toFixed(3)})`;
        ctx.fillRect(sx - pSize * 0.5, sy - pSize * 0.5, pSize, pSize);
      }

      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const isIn = entries.some((e) => e.isIntersecting);
        visible = isIn;
        if (isIn && raf === 0) {
          lastT = performance.now();
          raf = requestAnimationFrame(frame);
        }
      },
      { rootMargin: "120px" }
    );
    io.observe(wrap);

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      canvas.removeEventListener("touchmove", onTouch);
      canvas.removeEventListener("touchend", onLeave);
    };
  }, []);

  const modeLabel =
    mode === "core" ? "Core Band" : mode === "orbit" ? "Orbit Ring" : "Field Pulse";

  return (
    <section
      id="motion-lab"
      className="relative z-10 w-full border-y border-white/10 bg-[#030404]"
    >
      <div
        ref={wrapRef}
        className="relative mx-auto flex h-[540px] w-full max-w-[1600px] items-center justify-center overflow-hidden md:h-[640px]"
      >
        <canvas
          ref={canvasRef}
          onClick={handleToggle}
          className="h-full w-full cursor-pointer touch-pan-y"
          aria-label="Interactive 3D golden particle sphere — move cursor to distort, click to morph"
        />

        {/* Minimal editorial bottom overlay mirroring motion.dev calm layout */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-6 px-6 pb-8 md:px-10 md:pb-10">
          <div className="max-w-md">
            <p className="font-micro text-[9.5px] text-[#e2be82]/85">
              Interactive Physics · 2,880 Particles
            </p>
            <h3 className="mt-2.5 text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.06] font-medium tracking-[-0.025em] text-[#f4f1ea]">
              Motion that feels{" "}
              <span className="font-editorial text-[#e8c68c]">alive.</span>
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[#a8a399]">
              Move your cursor across the field to bend the sphere, or click to cycle its form.
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggle}
            className="pointer-events-auto group inline-flex cursor-pointer items-center gap-3 border border-[#e2be82]/40 bg-[#090806]/80 px-4 py-2.5 font-micro text-[10px] text-[#f0dec0] backdrop-blur-xs transition-colors hover:border-[#f0c975] hover:bg-[#f0c975] hover:text-[#080705]"
          >
            <span>Mode: {modeLabel}</span>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
          </button>
        </div>
      </div>
    </section>
  );
}
