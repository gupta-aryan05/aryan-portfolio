import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";

type Formation = "sphere" | "barrel" | "helix";

interface GalleryCard {
  id: string;
  title: string;
  kicker: string;
  meta: string;
  bg: string;
  fg: string;
  accent: string;
  github?: string;
  demo?: string;
  badge?: string;
  image?: string;
}

const CARDS: GalleryCard[] = [
  {
    id: "aryan-portfolio",
    title: "This Portfolio",
    kicker: "META / REPO",
    meta: "React · Canvas · Motion",
    bg: "#5f5b9c",
    fg: "#f7f4eb",
    accent: "#f2c14e",
    badge: "YOU ARE HERE",
    github: "https://github.com/gupta-aryan05/aryan-portfolio",
    demo: "https://aryan-portfolio-navy.vercel.app",
  },
  {
    id: "civic-bridge-ai",
    title: "CivicBridge AI",
    kicker: "GEMINI + ZOD",
    meta: "Civic Tech · Multimodal",
    bg: "#233c34",
    fg: "#eef3eb",
    accent: "#8bc1a4",
    github: "https://github.com/gupta-aryan05/civic-bridge-ai",
  },
  {
    id: "raahi",
    title: "RAAHI",
    kicker: "EXPLORE LOCAL",
    meta: "Heritage Quests · AI",
    bg: "#d99e26",
    fg: "#1d160b",
    accent: "#fff5d8",
    github: "https://github.com/gupta-aryan05/raahi-ai-explore-local",
  },
  {
    id: "routelab",
    title: "RouteLab",
    kicker: "ALGORITHMS",
    meta: "A* · Dijkstra · Canvas",
    bg: "#e9dfd2",
    fg: "#1d261f",
    accent: "#9f2222",
    github: "https://github.com/gupta-aryan05/routelab",
    demo: "https://gupta-aryan05.github.io/routelab/",
  },
  {
    id: "guardiango",
    title: "GuardianGo",
    kicker: "SAFETY AI",
    meta: "Geolocation · Check-ins",
    bg: "#c73e2d",
    fg: "#fbf4ef",
    accent: "#ffd5a8",
    github: "https://github.com/gupta-aryan05/guardiango-stay-connected",
    demo: "https://journey-guardian-go.lovable.app",
  },
  {
    id: "study-pilot",
    title: "Study Pilot AI",
    kicker: "EDTECH",
    meta: "Groq AI · Weekly Plans",
    bg: "#ea7a9d",
    fg: "#281119",
    accent: "#4fa86c",
    github: "https://github.com/gupta-aryan05/Study-Pilot-AI",
    demo: "https://study-pilot-ai-rho.vercel.app",
  },
  {
    id: "excuss-gen",
    title: "Excuss Gen",
    kicker: "GEN AI TOOL",
    meta: "TypeScript · Prompts",
    bg: "#f2ece4",
    fg: "#211d1a",
    accent: "#c95b7a",
    github: "https://github.com/gupta-aryan05/excuss-gen",
    demo: "https://excuss-gen.lovable.app",
  },
  {
    id: "sawra-care",
    title: "Sawra Care",
    kicker: "WEB PRODUCT",
    meta: "React · Smooth Orders",
    bg: "#4c7a67",
    fg: "#f4f7f2",
    accent: "#d6e5cb",
    github: "https://github.com/gupta-aryan05/sawra-care-hub",
    demo: "https://preview--sawra-smooth-orders.lovable.app/",
  },
  {
    id: "claude-cert",
    title: "Claude Code",
    kicker: "ANTHROPIC",
    meta: "Course Completion Badge",
    bg: "#689b87",
    fg: "#101815",
    accent: "#dce7df",
    image: "/certs/claude-code-in-action.png",
  },
  {
    id: "deloitte-cert",
    title: "Deloitte Sim",
    kicker: "FORAGE 2026",
    meta: "Data Analytics & Forensics",
    bg: "#e6ebe6",
    fg: "#121a16",
    accent: "#86bc25",
    image: "/certs/deloitte-data-analytics.png",
  },
  {
    id: "birthday-diya",
    title: "Birthday Diya",
    kicker: "CREATIVE WEB",
    meta: "Interactive Experience",
    bg: "#d8573a",
    fg: "#fff5ec",
    accent: "#f8c963",
    github: "https://github.com/gupta-aryan05/birthday-diya",
  },
  {
    id: "motion-lab",
    title: "Motion Lab",
    kicker: "3D CANVAS",
    meta: "4,570 Particle Sphere",
    bg: "#161412",
    fg: "#f4eee2",
    accent: "#e5b869",
    demo: "#motion-lab",
  },
];

interface Vec3 {
  x: number;
  y: number;
  z: number;
  rotY: number;
  rotX: number;
}

function getTargetPose(i: number, n: number, mode: Formation, radius: number): Vec3 {
  if (mode === "helix") {
    const angle = i * ((Math.PI * 2) / 5.4);
    const ySpan = 320;
    const y = ((i / (n - 1)) - 0.5) * ySpan;
    return {
      x: Math.sin(angle) * radius * 0.92,
      y,
      z: Math.cos(angle) * radius * 0.92,
      rotY: angle,
      rotX: 0,
    };
  }
  if (mode === "barrel") {
    const rows = 2;
    const cols = Math.ceil(n / rows);
    const r = Math.floor(i / cols);
    const c = i % cols;
    const angle = (c / cols) * Math.PI * 2 + (r % 2 === 1 ? Math.PI / cols : 0);
    const y = (r === 0 ? -95 : 95);
    return {
      x: Math.sin(angle) * radius * 0.98,
      y,
      z: Math.cos(angle) * radius * 0.98,
      rotY: angle,
      rotX: 0,
    };
  }
  // sphere (Fibonacci lattice)
  const golden = Math.PI * (3 - Math.sqrt(5));
  const yNorm = 1 - (i / Math.max(1, n - 1)) * 2;
  const ringR = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
  const theta = golden * i;
  const r = radius * 0.95;
  return {
    x: Math.cos(theta) * ringR * r,
    y: yNorm * r * 0.78,
    z: Math.sin(theta) * ringR * r,
    rotY: Math.atan2(Math.cos(theta) * ringR, Math.sin(theta) * ringR),
    rotX: -yNorm * 0.25,
  };
}

export function DepthGallery() {
  const [formation, setFormation] = useState<Formation>("helix");
  const [focusedIdx, setFocusedIdx] = useState(0);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stateRef = useRef({
    yaw: 0,
    targetYaw: 0,
    pitch: -0.04,
    targetPitch: -0.04,
    dragging: false,
    lastX: 0,
    lastY: 0,
    formation: "helix" as Formation,
    poses: CARDS.map((_, i) => getTargetPose(i, CARDS.length, "helix", 250)),
    autoSpin: true,
    focused: 0,
  });

  useEffect(() => {
    stateRef.current.formation = formation;
  }, [formation]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let lastT = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      const st = stateRef.current;

      const stageW = stageRef.current?.clientWidth || 1000;
      const radius = Math.min(300, Math.max(195, stageW * 0.25));
      const focal = 720;

      if (!st.dragging && st.autoSpin && !prefersReduced) {
        st.targetYaw += dt * 0.22;
      }

      st.yaw += (st.targetYaw - st.yaw) * 0.08;
      st.pitch += (st.targetPitch - st.pitch) * 0.08;

      const cosY = Math.cos(st.yaw);
      const sinY = Math.sin(st.yaw);
      const cosX = Math.cos(st.pitch);
      const sinX = Math.sin(st.pitch);

      let frontIdx = 0;
      let maxZ = -Infinity;

      for (let i = 0; i < CARDS.length; i++) {
        const target = getTargetPose(i, CARDS.length, st.formation, radius);
        const cur = st.poses[i];
        cur.x += (target.x - cur.x) * 0.09;
        cur.y += (target.y - cur.y) * 0.09;
        cur.z += (target.z - cur.z) * 0.09;

        // Rotate in world space
        const rx = cur.x * cosY + cur.z * sinY;
        const rz0 = -cur.x * sinY + cur.z * cosY;
        const ry = cur.y * cosX - rz0 * sinX;
        const rz = cur.y * sinX + rz0 * cosX;

        if (rz > maxZ) {
          maxZ = rz;
          frontIdx = i;
        }

        const normDepth = Math.max(0, Math.min(1, (rz + radius) / (radius * 2))); // 0 = back, 1 = front
        const scale = focal / (focal - rz);
        const blurPx = Math.pow(1 - normDepth, 1.45) * 9.5;
        const opacity = 0.28 + Math.pow(normDepth, 1.15) * 0.72;

        const el = cardRefs.current[i];
        if (el) {
          el.style.transform = `translate(-50%, -50%) translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0px) scale(${(scale * 0.86).toFixed(3)})`;
          el.style.zIndex = String(Math.round(normDepth * 100));
          el.style.filter = blurPx > 0.35 ? `blur(${blurPx.toFixed(1)}px)` : "none";
          el.style.opacity = opacity.toFixed(3);
          el.style.boxShadow =
            normDepth > 0.86
              ? "0 28px 70px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.28)"
              : "0 14px 35px rgba(0,0,0,0.55)";
        }
      }

      if (frontIdx !== st.focused) {
        st.focused = frontIdx;
        setFocusedIdx(frontIdx);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const bringToFront = (idx: number) => {
    const st = stateRef.current;
    const stageW = stageRef.current?.clientWidth || 1000;
    const radius = Math.min(300, Math.max(195, stageW * 0.25));
    const pose = getTargetPose(idx, CARDS.length, st.formation, radius);
    const angle = Math.atan2(pose.x, pose.z);
    st.targetYaw = -angle;
    st.targetPitch = -pose.y / (radius * 4.5);
    st.autoSpin = false;
    setFocusedIdx(idx);
    // Resume gentle spin after a short idle
    window.setTimeout(() => {
      stateRef.current.autoSpin = true;
    }, 5500);
  };

  const active = CARDS[focusedIdx] ?? CARDS[0];

  return (
    <section
      id="portfolio-showcase"
      className="relative z-10 w-full border-y border-white/10 bg-[#030404] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-10">
        {/* Section header */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-10">
          <div>
            <div className="font-micro mb-4 flex items-center gap-2.5 text-[10px] text-[#cfd6c6]/80">
              <span className="inline-block h-2 w-2 rounded-full bg-[#e4e9db]" />
              <span>Featured Repo · This Portfolio</span>
            </div>
            <h2 className="text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.02] font-medium tracking-[-0.03em] text-[#f4f3ee]">
              Built in the open.{" "}
              <span className="font-editorial text-[#d9dfc9]">Depth of field.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/gupta-aryan05/aryan-portfolio"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-white/25 bg-white/[0.04] px-4 py-2.5 font-micro text-[10px] text-[#eef1e6] transition-colors hover:border-white hover:bg-white hover:text-[#050806]"
            >
              <Github className="h-3.5 w-3.5" />
              aryan-portfolio
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href="https://aryan-portfolio-navy.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-[#d1d9c4]/70 bg-[#d1d9c4] px-4 py-2.5 font-micro text-[10px] font-medium text-[#060b08] transition-colors hover:bg-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live on Vercel
            </a>
          </div>
        </div>

        {/* Pure black Depth-of-Field 3D Gallery Stage (matching motion.dev) */}
        <div
          ref={stageRef}
          onPointerDown={(e) => {
            stateRef.current.dragging = true;
            stateRef.current.autoSpin = false;
            stateRef.current.lastX = e.clientX;
            stateRef.current.lastY = e.clientY;
            (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!stateRef.current.dragging) return;
            const dx = e.clientX - stateRef.current.lastX;
            const dy = e.clientY - stateRef.current.lastY;
            stateRef.current.lastX = e.clientX;
            stateRef.current.lastY = e.clientY;
            stateRef.current.targetYaw += dx * 0.008;
            stateRef.current.targetPitch = Math.max(
              -0.48,
              Math.min(0.48, stateRef.current.targetPitch + dy * 0.004)
            );
          }}
          onPointerUp={() => {
            stateRef.current.dragging = false;
            window.setTimeout(() => {
              stateRef.current.autoSpin = true;
            }, 4000);
          }}
          onPointerCancel={() => {
            stateRef.current.dragging = false;
          }}
          className="relative flex h-[470px] w-full cursor-grab items-center justify-center overflow-hidden select-none active:cursor-grabbing md:h-[560px]"
        >
          {/* Centered 3D card origin */}
          <div className="relative h-0 w-0">
            {CARDS.map((card, i) => (
              <button
                key={card.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (i === focusedIdx) {
                    const target = card.demo || card.github;
                    if (target?.startsWith("#")) {
                      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
                    } else if (target) {
                      window.open(target, "_blank", "noreferrer");
                    }
                  } else {
                    bringToFront(i);
                  }
                }}
                style={{
                  backgroundColor: card.bg,
                  color: card.fg,
                }}
                className="absolute top-0 left-0 flex h-[196px] w-[148px] cursor-pointer flex-col justify-between overflow-hidden rounded-[2px] p-3.5 text-left transition-[box-shadow] duration-300 md:h-[228px] md:w-[172px]"
              >
                {card.image ? (
                  <>
                    <img
                      src={card.image}
                      alt={card.title}
                      draggable={false}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
                    <span className="relative z-10 font-mono text-[8px] tracking-[0.16em] text-white/90 uppercase">
                      {card.kicker}
                    </span>
                    <div className="relative z-10">
                      <p className="text-[15px] leading-tight font-semibold text-white">
                        {card.title}
                      </p>
                      <p className="mt-0.5 text-[9.5px] text-white/80">{card.meta}</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-[8px] tracking-[0.16em] uppercase opacity-75">
                        {card.kicker}
                      </span>
                      {card.badge && (
                        <span
                          className="rounded-full px-1.5 py-0.5 font-mono text-[6.5px] font-semibold tracking-wider"
                          style={{ backgroundColor: card.accent, color: "#12110e" }}
                        >
                          LIVE
                        </span>
                      )}
                    </div>

                    {/* Graphic center accent block inspired by motion.dev posters */}
                    <div
                      className="my-auto flex h-[64px] w-full items-center justify-center rounded-[2px] md:h-[78px]"
                      style={{ backgroundColor: "rgba(0,0,0,0.16)" }}
                    >
                      <div
                        className="h-9 w-16 rounded-[3px] shadow-md md:h-11 md:w-20"
                        style={{ backgroundColor: card.accent }}
                      />
                    </div>

                    <div>
                      <p className="text-[15px] leading-tight font-semibold tracking-tight md:text-[17px]">
                        {card.title}
                      </p>
                      <p className="mt-0.5 text-[9.5px] opacity-80">{card.meta}</p>
                    </div>
                  </>
                )}
              </button>
            ))}
          </div>

          {/* Exact bottom formation switcher pill: SPHERE | BARREL | HELIX */}
          <div
            onPointerDown={(e) => e.stopPropagation()}
            className="absolute bottom-4 left-1/2 z-[120] flex -translate-x-1/2 items-center border border-white/16 bg-[#070808]/90 p-0.5 backdrop-blur-xs"
          >
            {(["sphere", "barrel", "helix"] as Formation[]).map((m) => {
              const isOn = formation === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setFormation(m)}
                  className={`cursor-pointer px-3.5 py-1.5 font-mono text-[9.5px] tracking-[0.14em] uppercase transition-colors ${
                    isOn
                      ? "bg-[#f2f4ec] font-semibold text-[#060907]"
                      : "text-[#9ca69a] hover:text-white"
                  }`}
                >
                  {m}
                </button>
              );
            })}
          </div>
        </div>

        {/* Focused card live caption bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
          <div className="flex items-center gap-4">
            <span
              className="inline-block h-3 w-3 rounded-[1px]"
              style={{ backgroundColor: active.accent }}
            />
            <span className="text-[15px] font-medium text-[#f2f4ec]">{active.title}</span>
            <span className="hidden text-[12.5px] text-[#98a395] sm:inline">{active.meta}</span>
          </div>

          <div className="flex items-center gap-5 font-micro text-[9.5px] text-[#c8d1c2]">
            <span className="hidden text-[#7b8679] md:inline">Drag to orbit · Click card to open</span>
            {active.github && (
              <a
                href={active.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-white"
              >
                Repo <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
            {active.demo && !active.demo.startsWith("#") && (
              <a
                href={active.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-white"
              >
                Live <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
