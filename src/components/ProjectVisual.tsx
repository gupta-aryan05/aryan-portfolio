import type { Project } from "../lib/data";

/**
 * Clean, bespoke mini UI mockups sized to fill their dedicated preview frame
 * without colliding with card headers or captions.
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

  // CivicBridge AI — Dark technical Gemini verification dashboard
  if (id.includes("civic")) {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0e1613] p-4 text-[#d8e1d2]">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#8fb89e]" />
            <span className="font-mono text-[9px] tracking-wider uppercase text-[#cbd6c4]">
              CivicBridge Console
            </span>
          </div>
          <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[8px] text-[#9eb5a6]">
            GEMINI + ZOD
          </span>
        </div>

        {/* Waveform / analytics bars */}
        <div className={`my-2 grid grid-cols-12 items-end gap-1 ${compact ? "h-12" : "h-24"}`}>
          {[42, 68, 55, 88, 72, 95, 62, 78, 50, 84, 92, 64].map((h, i) => (
            <div
              key={i}
              className="rounded-t-[2px] bg-gradient-to-t from-[#385546] to-[#90b49d]"
              style={{ height: `${h}%`, opacity: 0.72 + (i % 3) * 0.1 }}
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
              <div key={k} className="border border-white/10 bg-black/30 p-2">
                <p className="font-mono text-[7px] tracking-wider text-white/50">{k}</p>
                <p className="mt-0.5 font-mono text-xs text-[#e8eee0]">{v}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-2 grid grid-cols-6 gap-1 border-t border-white/10 pt-2">
          {["PARSE", "AUDIT", "GEO", "RISK", "DRAFT", "LOG"].map((label) => (
            <div key={label} className="bg-white/[0.04] px-1 py-1 text-center">
              <span className="block font-mono text-[7px] text-[#9eb0a2]">{label}</span>
              <span className="mt-1 block h-0.5 w-full bg-[#7aa18a]/50" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // RAAHI — Crisp editorial parchment travel & quest UI
  if (id.includes("raahi")) {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#d8dcd3] p-4 text-[#141a16]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[8px] tracking-widest uppercase text-[#3c4a40]">
              Explore Local · Haryana
            </p>
            <p className="mt-1 max-w-[210px] text-[17px] leading-[1.08] font-semibold tracking-tight">
              Beyond maps. Into heritage stories.
            </p>
          </div>
          <div className="shrink-0 rounded-sm bg-[#8a5d3b] px-2.5 py-1.5 font-mono text-[8px] font-medium tracking-wider text-white">
            START TRAIL
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            ["12", "DESTINATIONS"],
            ["XP", "QUEST BADGES"],
            ["AI", "CLUE ENGINE"],
          ].map(([big, small]) => (
            <div key={small} className="border border-black/10 bg-white/75 px-2.5 py-2">
              <p className="text-sm font-semibold">{big}</p>
              <p className="font-mono text-[7px] tracking-wider text-black/60">{small}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // RouteLab — Warm cream & forest pathfinding workbench
  if (id.includes("routelab")) {
    const lit = new Set([12, 13, 14, 24, 34, 44, 45, 46, 47, 37, 27, 28, 29, 39]);
    const walls = new Set([15, 25, 35, 22, 32, 42, 18, 26, 36]);
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#d3d8ce] p-4 text-[#17211a]">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[8px] tracking-widest uppercase text-[#3f4f42]">
              A* · Dijkstra · BFS · DFS
            </p>
            <p className="mt-0.5 text-[15px] font-semibold tracking-tight">
              Algorithm Terrain Workbench
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-[#17211a] px-2.5 py-1 font-mono text-[8px] text-[#dce2d5]">
            LIVE
          </span>
        </div>

        <div className="mt-3 grid grid-cols-10 gap-1">
          {Array.from({ length: 50 }).map((_, idx) => (
            <div
              key={idx}
              className={`h-3 rounded-[2px] border border-black/10 ${
                idx === 12
                  ? "bg-[#9e2a2b]"
                  : idx === 39
                    ? "bg-[#2e6f40]"
                    : lit.has(idx)
                      ? "bg-[#52796f]"
                      : walls.has(idx)
                        ? "bg-[#1e2620]"
                        : "bg-white/65"
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  // GuardianGo / Study Pilot / others — clean editorial dark frame
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0e1511] p-6 text-[#eef1e6]">
      <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#8f9b8c]">
        {project.category || "PROJECT"}
      </div>
      <div>
        <p className="font-editorial text-4xl leading-none text-[#d7dfcc]">{project.title}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((t) => (
            <span
              key={t}
              className="border border-white/15 px-2 py-0.5 font-mono text-[9px] text-white/65"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
