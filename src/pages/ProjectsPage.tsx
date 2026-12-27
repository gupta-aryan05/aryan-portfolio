import { useMemo, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, Github, X } from "lucide-react";
import { createPortal } from "react-dom";
import { useEffect } from "react";
import { ProjectVisual } from "../components/ProjectVisual";
import { safeHref, type Project } from "../lib/data";

export function ProjectsPage({ items }: { items: Project[] }) {
  const real = useMemo(() => items.filter((p) => !p.placeholder), [items]);
  const categories = useMemo(
    () => ["All work", ...Array.from(new Set(real.map((p) => p.category).filter(Boolean)))],
    [real]
  );

  const [filter, setFilter] = useState("All work");
  const [view, setView] = useState<"showcase" | "grid">("showcase");
  const [activeIdx, setActiveIdx] = useState(0);
  const [modal, setModal] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (filter === "All work" ? real : real.filter((p) => p.category === filter)),
    [real, filter]
  );

  const safeIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));
  const step = (d: number) =>
    setActiveIdx((i) => (i + d + filtered.length) % Math.max(1, filtered.length));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (modal) {
        if (e.key === "Escape") setModal(null);
        return;
      }
      if (view === "showcase" && filtered.length > 1) {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modal, view, filtered.length]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="relative z-10 mx-auto min-h-screen w-full max-w-[1600px] px-6 pt-32 pb-24 md:px-10 md:pt-36">
      {/* Header matching screenshot */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="font-micro mb-5 flex items-center gap-2 text-[10px] text-[#cfd6c6]/80">
            <span>+</span>
            <span>Ideas, taken further</span>
          </p>
          <h1 className="text-[clamp(2.9rem,6.5vw,5.4rem)] leading-[0.96] font-normal tracking-[-0.035em] text-[#eef1e6]">
            Selected projects.
          </h1>
        </div>
        <div className="lg:col-span-4 lg:pb-2">
          <p className="max-w-xs text-[13.5px] leading-[1.65] text-[#c0c9ba] lg:ml-auto">
            A look at the things I&rsquo;m building around applied AI, full-stack products,
            algorithms, and interactive web systems.
          </p>
        </div>
      </div>

      {/* Filter & View Bar */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/14 pt-5 pb-10">
        <span className="font-micro text-[10.5px] text-[#c7cfc0]/85">
          Selected work / {pad(filtered.length)}
        </span>

        <div className="flex flex-wrap items-center gap-5">
          <label className="flex items-center gap-2.5 text-[12px] text-[#9ea89b]">
            <span>Explore</span>
            <select
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setActiveIdx(0);
              }}
              className="cursor-pointer border border-white/18 bg-[#08100c]/90 px-3.5 py-2 text-[12.5px] text-[#eef1e6] outline-none hover:border-white/35"
            >
              {categories.map((c) => (
                <option key={c} value={c} className="bg-[#08100c]">
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2.5 text-[12px] text-[#9ea89b]">
            <span>View</span>
            <select
              value={view}
              onChange={(e) => setView(e.target.value as "showcase" | "grid")}
              className="cursor-pointer border border-white/18 bg-[#08100c]/90 px-3.5 py-2 text-[12.5px] text-[#eef1e6] outline-none hover:border-white/35"
            >
              <option value="showcase" className="bg-[#08100c]">
                Showcase
              </option>
              <option value="grid" className="bg-[#08100c]">
                Grid
              </option>
            </select>
          </label>
        </div>
      </div>

      {/* GPU-Smooth 3D Fanned Showcase Deck (zero blur filter lag) */}
      {view === "showcase" ? (
        <div className="relative flex flex-col items-center">
          <div className="relative flex h-[430px] w-full items-center justify-center overflow-hidden sm:h-[460px]">
            {filtered.map((proj, idx) => {
              const n = filtered.length;
              let diff = idx - safeIdx;
              if (diff > n / 2) diff -= n;
              if (diff < -n / 2) diff += n;
              const abs = Math.abs(diff);
              if (abs > 3) return null;

              const isCenter = diff === 0;
              const tx = diff * 185;
              const scale = isCenter ? 1 : Math.max(0.7, 0.9 - abs * 0.08);
              const opacity = isCenter ? 1 : Math.max(0.32, 0.88 - abs * 0.22);
              const zIndex = 20 - abs * 3;
              const rotY = diff * -6;

              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => (isCenter ? setModal(proj) : setActiveIdx(idx))}
                  style={{
                    transform: `translate3d(${tx}px, ${abs * 12}px, 0) perspective(1100px) rotateY(${rotY}deg) scale(${scale})`,
                    opacity,
                    zIndex,
                  }}
                  className="group absolute flex h-[390px] w-[300px] cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/18 bg-[#0b130f] text-left shadow-2xl shadow-black/70 transition-[transform,opacity,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform hover:border-white/40 sm:h-[420px] sm:w-[360px]"
                >
                  <div className="relative h-[68%] w-full overflow-hidden border-b border-white/12">
                    <ProjectVisual project={proj} />
                    <span className="absolute top-3 left-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[9.5px] text-white/90 backdrop-blur-xs">
                      {pad(idx + 1)} / {pad(n)}
                    </span>
                    <span className="circle-arrow !h-9 !w-9 absolute right-3 bottom-3 text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="font-micro text-[9px] text-[#aeb8a9]">{proj.category}</p>
                      <h3 className="mt-1.5 text-2xl font-medium tracking-tight text-[#f2f4ec]">
                        {proj.title}
                      </h3>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9.5px] text-[#8c978a]">
                        {proj.tags.slice(0, 2).join(" · ")}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#d1d9c4]" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {filtered.length > 1 && (
            <div className="mt-4 flex items-center gap-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous project"
                className="circle-arrow !h-9 !w-9 cursor-pointer text-[#eef1e6]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono text-[11px] text-[#b8c2b2]">
                {pad(safeIdx + 1)} / {pad(filtered.length)}
              </span>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next project"
                className="circle-arrow !h-9 !w-9 cursor-pointer text-[#eef1e6]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => setModal(proj)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/14 bg-[#080f0c]/88 text-left transition-colors hover:border-white/35"
            >
              <div className="flex items-center justify-between border-b border-white/12 px-5 py-3">
                <span className="font-micro text-[9.5px] text-[#b8c2b2]">
                  {pad(idx + 1)} / {pad(filtered.length)}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#d6ddcf]/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div className="h-[190px] w-full overflow-hidden border-b border-white/12">
                <ProjectVisual project={proj} />
              </div>
              <div className="p-5">
                <p className="font-micro text-[9px] text-[#9ea99b]">{proj.category}</p>
                <h3 className="mt-1.5 text-2xl font-medium tracking-tight text-[#f2f4ec]">
                  {proj.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#b9c2b5]">
                  {proj.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {modal &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={modal.title}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
            onClick={() => setModal(null)}
          >
            <div
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-white/18 bg-[#080f0c] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/12 bg-[#080f0c]/95 px-6 py-4">
                <span className="font-micro text-[10px] text-[#b8c2b2]">{modal.category}</span>
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  aria-label="Close project"
                  className="circle-arrow !h-8 !w-8 cursor-pointer text-[#eef1e6]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="aspect-[16/7] w-full overflow-hidden border-b border-white/12">
                <ProjectVisual project={modal} />
              </div>
              <div className="p-6 md:p-7">
                <h3 className="text-3xl font-medium tracking-tight text-[#f2f4ec]">{modal.title}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#c6cec0]">
                  {modal.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {modal.tags.map((t) => (
                    <span
                      key={t}
                      className="border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[10.5px] text-[#cfd7c7]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap gap-4 border-t border-white/12 pt-5">
                  {safeHref(modal.demo) && (
                    <a
                      href={safeHref(modal.demo)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#d1d9c4] bg-[#d1d9c4] px-5 py-2.5 font-micro text-[10px] font-medium text-[#060b08] hover:bg-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> Live demo
                    </a>
                  )}
                  {safeHref(modal.github) && (
                    <a
                      href={safeHref(modal.github)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-white/25 px-5 py-2.5 font-micro text-[10px] text-[#eef1e6] hover:border-white hover:bg-white/5"
                    >
                      <Github className="h-3.5 w-3.5" /> Source code
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
