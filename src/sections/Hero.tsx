import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { ProjectVisual } from "../components/ProjectVisual";
import type { Project, Settings } from "../lib/data";

export function Hero({
  featured,
  onOpenProject,
  settings,
}: {
  featured?: Project;
  onOpenProject: (p: Project) => void;
  settings: Settings;
}) {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-x-clip px-6 pt-28 pb-7 md:px-10 md:pt-32"
    >
      {/* Main hero grid */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1600px] grid-cols-1 items-start gap-12 pt-4 lg:grid-cols-12 lg:items-center lg:pt-0">
        {/* Left editorial copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 xl:col-span-5"
        >
          <div className="font-micro mb-7 flex items-center gap-2.5 text-[10px] text-[#cfd6c6]/85">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#e4e9db]" />
            <span>Applied AI Mind. Full-Stack Builder.</span>
          </div>

          <h1 className="text-[clamp(2.9rem,5.2vw,4.7rem)] leading-[0.98] font-medium tracking-[-0.03em] text-[#f2f4ec]">
            Where curiosity
            <br />
            becomes
            <br />
            <span className="font-editorial text-[clamp(3.3rem,5.9vw,5.4rem)] leading-[0.95] text-[#e7ece0]">
              possibility.
            </span>
          </h1>

          <p className="mt-6 max-w-[330px] text-[14.5px] leading-[1.6] text-[#dbe1d4] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
            I&rsquo;m Aryan. I connect ideas, models, and a little ambition to build things that
            matter.
          </p>

          <button
            type="button"
            onClick={() => scrollTo("projects")}
            className="group mt-7 inline-flex cursor-pointer items-center gap-3.5 text-[#f2f4ec] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
          >
            <span className="font-micro text-[10.5px] transition-colors group-hover:text-white">
              Explore my world
            </span>
            <span className="circle-arrow">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </motion.div>

        {/* Right floating showcase preview card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:col-span-6 lg:flex lg:justify-end lg:pr-8 xl:col-span-7 xl:pr-12"
        >
          {featured && (
            <button
              type="button"
              onClick={() => onOpenProject(featured)}
              className="group w-[260px] cursor-pointer text-left xl:w-[290px]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/15 bg-[#0d1411]/90 shadow-2xl shadow-black/60 backdrop-blur-sm">
                <ProjectVisual project={featured} compact />
                <div className="absolute inset-0 bg-black/15 transition-colors duration-300 group-hover:bg-black/5" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="circle-arrow !h-10 !w-10 !border-white/55 !bg-black/45 text-[#f2f4ec] backdrop-blur-sm">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
              <div className="font-micro mt-2.5 flex items-center justify-between text-[9.5px] text-[#cfd5c7]/80">
                <span>A look inside</span>
                <span>{featured.title.toUpperCase()} / 2026</span>
              </div>
            </button>
          )}
        </motion.div>
      </div>

      {/* Vertical rotated edge note on right — pinned cleanly inside outer margin */}
      <div className="pointer-events-none fixed right-2 top-1/2 z-10 hidden -translate-y-1/2 select-none lg:block">
        <p className="font-micro whitespace-nowrap [writing-mode:vertical-rl] text-[9px] tracking-[0.26em] text-[#d5dcce]/60 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
          IDEAS INTO IMPACT — VOL. 01
        </p>
      </div>

      {/* Bottom edge micro labels */}
      <div className="relative z-10 mx-auto mt-auto flex w-full max-w-[1600px] items-center justify-between pt-20">
        <span className="font-micro text-[9.5px] text-[#cfd5c7]/70">
          {settings.location ? `Based in ${settings.location}` : "Based in India"} · Thinking
          globally
        </span>
        <button
          type="button"
          onClick={() => scrollTo("about")}
          className="font-micro cursor-pointer text-[9.5px] text-[#cfd5c7]/75 transition-colors hover:text-white"
        >
          Scroll
        </button>
      </div>
    </section>
  );
}
