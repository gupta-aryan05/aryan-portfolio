import type { Project } from "../lib/data";

/**
 * Distinct, high-craft mini UI screens for every project card so the
 * fanned 3D Showcase deck looks rich, sharp, and varied across all 8 builds.
 */
export function ProjectVisual({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.title}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    );
  }

  const id = project.id.toLowerCase();

  // 1. CivicBridge AI — Dark technical Gemini verification telemetry
  if (id.includes("civic")) {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0c1613] p-4 text-[#d8e6dd]">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#68d391]" />
            <span className="font-mono text-[9px] tracking-wider uppercase text-[#cbd8cf]">
              CivicBridge Console
            </span>
          </div>
          <span className="rounded bg-[#68d391]/15 px-1.5 py-0.5 font-mono text-[8px] text-[#8fe4af]">
            GEMINI + ZOD
          </span>
        </div>

        <div className={`my-2 grid grid-cols-12 items-end gap-1 ${compact ? "h-12" : "h-24"}`}>
          {[42, 68, 55, 88, 72, 95, 62, 78, 50, 84, 92, 64].map((h, i) => (
            <div
              key={i}
              className="rounded-t-[2px] bg-gradient-to-t from-[#214f3d] to-[#74d6a3]"
              style={{ height: `${h}%`, opacity: 0.78 + (i % 3) * 0.08 }}
            />
          ))}
        </div>

        {!compact && (
          <div className="grid grid-cols-3 gap-2">
            {[
              ["VERIFIED", "98.4%"],
              ["CATEGORIES", "06"],
              ["GUARDRAILS", "STRICT"],
            ].map(([k, v]) => (
              <div key={k} className="border border-white/10 bg-black/35 p-2">
                <p className="font-mono text-[7px] tracking-wider text-white/50">{k}</p>
                <p className="mt-0.5 font-mono text-xs text-[#e8f2ea]">{v}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-2 grid grid-cols-6 gap-1 border-t border-white/10 pt-2">
          {["PARSE", "AUDIT", "GEO", "RISK", "DRAFT", "LOG"].map((label) => (
            <div key={label} className="bg-white/[0.05] px-1 py-1 text-center">
              <span className="block font-mono text-[7px] text-[#9eb8aa]">{label}</span>
              <span className="mt-1 block h-0.5 w-full bg-[#6bc794]/60" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 2. RAAHI — Warm editorial heritage & travel quest UI
  if (id.includes("raahi")) {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#ddd6c7] p-4 text-[#1e1b16]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[8px] tracking-widest uppercase text-[#6e5232]">
              Explore Local · Haryana
            </p>
            <p className="mt-1 max-w-[220px] font-serif text-[23px] leading-[1.02]">
              Beyond maps. <em>Into stories.</em>
            </p>
          </div>
          <div className="shrink-0 rounded-sm bg-[#8a512a] px-2.5 py-1.5 font-mono text-[8px] font-medium tracking-wider text-white">
            START TRAIL
          </div>
        </div>

        <div className="my-2 flex-1 rounded-md border border-[#1e1b16]/10 bg-gradient-to-br from-[#2b4d44] via-[#4a7060] to-[#b59467] p-3 text-[#f6f1e6]">
          <p className="font-mono text-[7.5px] tracking-widest uppercase opacity-80">
            Active Mystery Quest
          </p>
          <p className="mt-1 text-sm font-medium">Kurukshetra Heritage Circuit</p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-black/25">
            <div className="h-full w-2/3 rounded-full bg-[#f0cf85]" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            ["12", "STOPS"],
            ["XP", "BADGES"],
            ["AI", "CLUES"],
          ].map(([big, small]) => (
            <div key={small} className="border border-black/10 bg-white/80 px-2.5 py-2">
              <p className="text-sm font-semibold">{big}</p>
              <p className="font-mono text-[7px] tracking-wider text-black/60">{small}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 3. RouteLab — Light analytics & pathfinding workbench
  if (id.includes("routelab")) {
    const lit = new Set([12, 13, 14, 24, 34, 44, 45, 46, 47, 37, 27, 28, 29, 39]);
    const walls = new Set([15, 25, 35, 22, 32, 42, 18, 26, 36]);
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#eae7e1] p-4 text-[#19221c]">
        <div className="flex items-center justify-between gap-2 border-b border-black/10 pb-2">
          <div>
            <p className="font-mono text-[8px] tracking-widest uppercase text-[#47594c]">
              A* · Dijkstra · BFS · DFS
            </p>
            <p className="mt-0.5 text-[15px] font-semibold tracking-tight">
              Algorithm Terrain Workbench
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-[#19221c] px-2.5 py-1 font-mono text-[8px] text-[#e5ebe0]">
            LIVE
          </span>
        </div>

        <div className="my-2 grid grid-cols-3 gap-1.5">
          {[
            ["VISITED", "148"],
            ["COST", "24"],
            ["PATH", "OPTIMAL"],
          ].map(([k, v]) => (
            <div key={k} className="rounded bg-white/85 px-2 py-1.5 border border-black/8">
              <p className="font-mono text-[6.5px] text-black/50">{k}</p>
              <p className="text-xs font-semibold text-[#234d39]">{v}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-10 gap-1">
          {Array.from({ length: 50 }).map((_, idx) => (
            <div
              key={idx}
              className={`h-3 rounded-[2px] border border-black/10 ${
                idx === 12
                  ? "bg-[#b02a2a]"
                  : idx === 39
                    ? "bg-[#227a44]"
                    : lit.has(idx)
                      ? "bg-[#4f867a]"
                      : walls.has(idx)
                        ? "bg-[#1e2620]"
                        : "bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  // 4. GuardianGo — Deep crimson/slate live safety dashboard
  if (id.includes("guardian")) {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0e1018] p-4 text-[#edf0f7]">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="font-mono text-[9px] tracking-wider uppercase text-[#ff8f8f]">
            ● GuardianGo Active
          </span>
          <span className="rounded-full bg-[#e53e3e]/20 px-2 py-0.5 font-mono text-[7.5px] text-[#feb2b2]">
            LIVE GPS
          </span>
        </div>

        <div className="my-auto flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#151926] py-5">
          <span className="font-mono text-[8px] tracking-widest uppercase text-white/50">
            Next Check-In
          </span>
          <span className="mt-1 font-mono text-3xl font-semibold tracking-tight text-white">
            04:58
          </span>
          <span className="mt-3 rounded-full bg-[#2f855a] px-4 py-1 font-mono text-[8.5px] font-medium text-white">
            I&rsquo;M SAFE
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
            <p className="font-mono text-[6.5px] text-white/45">LOCATION</p>
            <p className="text-[10px] text-white/85">Shared · Trusted</p>
          </div>
          <div className="border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
            <p className="font-mono text-[6.5px] text-white/45">AI RISK</p>
            <p className="text-[10px] text-[#8fe4af]">Low · Normal</p>
          </div>
        </div>
      </div>
    );
  }

  // 5. Study Pilot AI — Crisp SaaS light-neutral growth/study planner
  if (id.includes("study")) {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#f2f1ee] p-4 text-[#161918]">
        <div className="flex items-center justify-between border-b border-black/10 pb-2">
          <span className="text-xs font-semibold">Study Pilot AI</span>
          <span className="rounded bg-[#2563eb]/12 px-2 py-0.5 font-mono text-[7.5px] text-[#1d4ed8]">
            GROQ AI
          </span>
        </div>

        <div className="my-2 grid grid-cols-2 gap-2">
          <div className="rounded border border-black/8 bg-white p-2.5">
            <p className="font-mono text-[7px] text-black/50">WEEKLY PLAN</p>
            <p className="mt-1 text-lg font-semibold">18.5h</p>
            <div className="mt-1.5 h-1 w-full bg-black/10 rounded">
              <div className="h-1 w-4/5 bg-[#2563eb] rounded" />
            </div>
          </div>
          <div className="rounded border border-black/8 bg-white p-2.5">
            <p className="font-mono text-[7px] text-black/50">SUBJECTS</p>
            <p className="mt-1 text-lg font-semibold">06</p>
            <p className="mt-1 font-mono text-[7px] text-[#15803d]">ON TRACK ↑</p>
          </div>
        </div>

        <div className="space-y-1.5">
          {["DSA — Dynamic Prog.", "Python & ML Basics", "Web Engineering Lab"].map((row, idx) => (
            <div
              key={row}
              className="flex items-center justify-between rounded border border-black/8 bg-white px-2.5 py-1.5 text-[10px]"
            >
              <span className="truncate font-medium">{row}</span>
              <span className="font-mono text-[8px] text-black/45">0{idx + 1}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 6. Excuss Gen — Clean editorial pastel card
  if (id.includes("excuss")) {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#d8d3c9] p-4 text-[#181614]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[8px] tracking-widest uppercase text-black/55">
            Prompt Utility
          </span>
          <span className="rounded-full bg-[#181614] px-2 py-0.5 font-mono text-[7.5px] text-white">
            AI GEN
          </span>
        </div>

        <div className="my-auto rounded-lg border border-black/10 bg-white/85 p-3.5 shadow-xs">
          <p className="font-mono text-[7px] uppercase text-black/45">Draft · Professional</p>
          <p className="mt-1.5 font-serif text-[19px] leading-[1.15]">
            &ldquo;Stuck debugging a prod timeout — joining in 10 mins.&rdquo;
          </p>
          <div className="mt-3 flex gap-1.5">
            {["Office", "Academic", "Copy"].map((b) => (
              <span
                key={b}
                className="rounded-full border border-black/12 bg-[#f3f1ed] px-2 py-0.5 font-mono text-[7px]"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 7. Sawra Care Hub — Calm botanical sage-white commerce layout
  if (id.includes("sawra")) {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#2b3b34] p-4 text-[#eef2ec]">
        <div className="flex items-center justify-between border-b border-white/12 pb-2">
          <span className="font-serif text-base italic">Sawra Care Hub</span>
          <span className="font-mono text-[8px] text-[#c7d7c8]">STOREFRONT</span>
        </div>

        <div className="my-auto grid grid-cols-2 gap-2">
          <div className="rounded-md bg-[#dce4d9] p-3 text-[#1c2822]">
            <p className="font-mono text-[7px] uppercase opacity-65">Orders</p>
            <p className="mt-1 text-xl font-semibold">Smooth</p>
            <p className="mt-1 text-[9px] opacity-75">Zero-friction checkout</p>
          </div>
          <div className="rounded-md border border-white/15 bg-white/8 p-3">
            <p className="font-mono text-[7px] uppercase text-white/60">UI Stack</p>
            <p className="mt-1 text-sm font-medium">React + TS</p>
            <p className="mt-1 text-[9px] text-white/70">Responsive cart</p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/12 pt-2 font-mono text-[7.5px] text-[#cbd7c8]">
          <span>LIVE PREVIEW</span>
          <span>2026</span>
        </div>
      </div>
    );
  }

  // 8. Aryan Portfolio — Mini moonlit shrine + ARYAN* card
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#060b08] via-[#0c1612] to-[#1a1310] p-4 text-[#eef1e6]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[8px] tracking-widest uppercase text-[#d1d9c4]/80">
          Live Site
        </span>
        <span className="h-7 w-7 rounded-full bg-gradient-to-br from-[#e2e6dc] to-[#6d746a] opacity-85 shadow-[0_0_18px_rgba(220,228,212,0.35)]" />
      </div>

      <div className="my-auto">
        <p className="font-mono text-[8px] uppercase text-[#c7cec0]/65">Moonlit Shrine · 3D Orb</p>
        <p className="mt-1 text-3xl font-semibold tracking-[0.06em] text-[#eef1e6]">
          ARYAN<span className="text-[#d1d9c4]">*</span>
        </p>
        <p className="mt-1 font-editorial text-lg text-[#c7d1bf]">Ideas into impact.</p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {["Canvas", "CSP", "Motion"].map((t) => (
          <span
            key={t}
            className="border border-white/15 bg-white/[0.04] px-2 py-0.5 font-mono text-[7.5px] text-[#d5dcce]"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
