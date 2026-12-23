import { useEffect } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import { motion } from "motion/react";
import { ProjectVisual } from "../components/ProjectVisual";
import { safeHref, type Project } from "../lib/data";

export function Projects({
  items,
  activeProject,
  onSelect,
}: {
  items: Project[];
  activeProject: Project | null;
  onSelect: (p: Project | null) => void;
}) {
  const real = items.filter((p) => !p.placeholder);
  const featured = real.slice(0, 3);
  const more = real.slice(3);
  const leftHero = featured[0];
  const rightStack = featured.slice(1, 3);

  // Close modal with Escape key & lock background scroll while open
  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onSelect(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeProject, onSelect]);

  return (
    <section
      id="projects"
      className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pt-16 pb-28 md:px-10 md:pt-24 md:pb-36"
    >
      {/* Section index hairline bar */}
      <div className="flex items-center justify-between border-t border-white/14 pt-4 pb-10">
        <div className="font-micro flex items-center gap-2.5 text-[10px] text-[#c7cfc0]/85">
          <span className="inline-block h-2.5 w-2.5 rounded-full border border-[#c7cfc0]/60 bg-gradient-to-r from-[#eef1e6] via-[#eef1e6] to-transparent" />
          <span>02 / Ideas out in the world</span>
        </div>
        <span className="font-micro text-[10px] text-[#b4beae]/80">Selected work</span>
      </div>

      {/* Heading row */}
      <div className="grid grid-cols-1 gap-6 pb-14 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className="text-[clamp(2.6rem,5.2vw,4.6rem)] leading-[1.0] font-medium tracking-[-0.03em] text-[#f2f4ec] drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
            Different worlds.
            <br />
            <span className="font-editorial text-[clamp(3rem,5.6vw,5.1rem)] text-[#dde3d4]">
              The same curiosity.
            </span>
          </h2>
        </div>
        <div className="lg:col-span-5 lg:flex lg:justify-end">
          <p className="max-w-[330px] text-[13.5px] leading-[1.65] text-[#c2cbbe]">
            From everyday products to experiments in applied AI. A few things I&rsquo;ve been
            building and exploring.
          </p>
        </div>
      </div>

      {/* Asymmetric Featured Cards Grid — Zero Overlaps! Clean top bar + preview + dark caption */}
      {featured.length > 0 && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left tall feature card */}
          {leftHero && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onSelect(leftHero)}
              className="group flex cursor-pointer flex-col overflow-hidden border border-white/16 bg-[#080e0b]/92 text-left backdrop-blur-xs transition-colors hover:border-white/30 lg:col-span-7"
            >
              {/* Card top meta strip */}
              <div className="flex items-center justify-between border-b border-white/12 px-5 py-3.5">
                <span className="font-micro text-[9.5px] text-[#cfd7c7]/80">01 / Selected</span>
                <span className="circle-arrow !h-8 !w-8 text-white">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>

              {/* Clean un-occluded visual window */}
              <div className="relative flex-1 min-h-[260px] w-full overflow-hidden border-b border-white/12">
                <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.02]">
                  <ProjectVisual project={leftHero} />
                </div>
              </div>

              {/* Crisp dark editorial footer */}
              <div className="p-6">
                <p className="font-micro text-[9.5px] text-[#b8c2b2]">{leftHero.category}</p>
                <h3 className="mt-2 text-3xl font-medium tracking-tight text-[#f2f4ec] md:text-4xl">
                  {leftHero.title}
                </h3>
                <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-[#c6cec0]/90">
                  {leftHero.description}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-white/12 pt-4 font-micro text-[9.5px] text-[#d5dcce]/85">
                  <span>{leftHero.demo ? "Live website" : "Open source build"}</span>
                  <span className="inline-flex items-center gap-1">
                    View project <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </motion.button>
          )}

          {/* Right stacked 2 cards */}
          <div className="grid grid-cols-1 gap-5 lg:col-span-5">
            {rightStack.map((proj, idx) => (
              <motion.button
                key={proj.id}
                type="button"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: 0.08 * (idx + 1), ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onSelect(proj)}
                className="group flex cursor-pointer flex-col overflow-hidden border border-white/16 bg-[#080e0b]/92 text-left backdrop-blur-xs transition-colors hover:border-white/30"
              >
                <div className="flex items-center justify-between border-b border-white/12 px-5 py-3">
                  <span className="font-micro text-[9.5px] text-[#cfd7c7]/80">
                    0{idx + 2} / Selected
                  </span>
                  <span className="circle-arrow !h-7 !w-7 text-white">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="relative h-[165px] w-full overflow-hidden border-b border-white/12">
                  <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.02]">
                    <ProjectVisual project={proj} />
                  </div>
                </div>

                <div className="p-5">
                  <p className="font-micro text-[9px] text-[#b8c2b2]">{proj.category}</p>
                  <h3 className="mt-1 text-2xl font-medium tracking-tight text-[#f2f4ec]">
                    {proj.title}
                  </h3>
                  <div className="mt-4 flex items-center justify-between border-t border-white/12 pt-3 font-micro text-[9px] text-[#d5dcce]/85">
                    <span>{proj.demo ? "Live website" : "Product workspace"}</span>
                    <span className="inline-flex items-center gap-1">
                      View project <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* More From The Workbench List Table */}
      {more.length > 0 && (
        <div className="mt-24">
          <div className="flex items-center justify-between pb-6">
            <span className="font-micro text-[10px] text-[#cfd7c7]/85">
              More from the workbench
            </span>
            <a
              href="https://github.com/gupta-aryan05"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 font-micro text-[10px] text-[#dfe5d8]"
            >
              <span>All projects</span>
              <span className="circle-arrow">
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </a>
          </div>

          <div className="border-t border-white/14 bg-[#060c09]/45 backdrop-blur-xs">
            {more.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => onSelect(proj)}
                className="group grid w-full cursor-pointer grid-cols-12 items-center border-b border-white/14 px-2 py-6 text-left transition-colors hover:bg-white/[0.04] md:px-4 md:py-7"
              >
                <span className="font-mono col-span-2 text-[10.5px] text-[#98a395] md:col-span-1">
                  {String(idx + 4).padStart(2, "0")}
                </span>
                <span className="col-span-8 text-xl font-medium tracking-tight text-[#eef1e6] transition-transform duration-300 group-hover:translate-x-1.5 md:col-span-5 md:text-2xl">
                  {proj.title}
                </span>
                <span className="col-span-5 hidden text-[13px] text-[#b9c2b5] md:block">
                  {proj.category}
                </span>
                <span className="col-span-2 flex justify-end md:col-span-1">
                  <ArrowUpRight className="h-4 w-4 text-[#d6ddcf]/80 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Portal Modal — Always sits cleanly above Navbar (z-[100]) with Esc + Backdrop close */}
      {activeProject &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md md:p-8"
            onClick={() => onSelect(null)}
          >
            <div
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-white/18 bg-[#080f0c] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/12 bg-[#080f0c]/95 px-6 py-4 backdrop-blur-sm">
                <span className="font-micro text-[10px] text-[#b8c2b2]">
                  {activeProject.category}
                </span>
                <button
                  type="button"
                  onClick={() => onSelect(null)}
                  aria-label="Close project details"
                  className="circle-arrow !h-8 !w-8 cursor-pointer text-[#eef1e6]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="aspect-[16/7] w-full overflow-hidden border-b border-white/12">
                <ProjectVisual project={activeProject} />
              </div>

              <div className="p-6 md:p-7">
                <h3 className="text-3xl font-medium tracking-tight text-[#f2f4ec] md:text-4xl">
                  {activeProject.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#c6cec0]">
                  {activeProject.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[10.5px] text-[#cfd7c7]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/12 pt-5">
                  {safeHref(activeProject.demo) && (
                    <a
                      href={safeHref(activeProject.demo)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#d1d9c4] bg-[#d1d9c4] px-5 py-2.5 font-micro text-[10px] font-medium text-[#060b08] transition-colors hover:bg-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live demo
                    </a>
                  )}
                  {safeHref(activeProject.github) && (
                    <a
                      href={safeHref(activeProject.github)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-white/25 px-5 py-2.5 font-micro text-[10px] text-[#eef1e6] transition-colors hover:border-white hover:bg-white/5"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Source code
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
