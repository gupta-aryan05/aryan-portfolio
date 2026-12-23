import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export function About({
  projectCount,
  certCount,
}: {
  projectCount: number;
  certCount: number;
}) {
  const pad = (n: number) => String(n).padStart(2, "0");
  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const stats = [
    { value: pad(Math.max(projectCount, 1)), label: "Projects & explorations", target: "projects" },
    { value: pad(Math.max(certCount, 1)), label: "Learning credentials", target: "certifications" },
    { value: "01", label: "Independent point of view", target: "approach" },
    { value: "∞", label: "Questions still to ask", target: "contact" },
  ];

  return (
    <section
      id="about"
      className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pt-32 pb-24 md:px-10 md:pt-44 md:pb-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="font-micro mb-7 text-[10px] text-[#cfd6c6]/70">
          Curiosity is the starting point.
        </p>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] font-medium tracking-[-0.03em] text-[#f2f4ec]">
              I see possibility.
              <br />
              Then I{" "}
              <span className="font-editorial text-[clamp(2.9rem,5.5vw,5rem)] text-[#dde3d4]">
                get to work.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-[460px] text-[18px] leading-[1.52] font-normal text-[#e9ede2] md:text-[21px]">
              I turn the questions worth asking into things worth building. My focus is on applied
              AI products, clean software, and systems that make a difference.
            </p>
            <p className="mt-5 max-w-[440px] text-[13.5px] leading-[1.68] text-[#aeb7a9]">
              I&rsquo;m a B.Tech CSE student at MM University, Mullana — aiming toward applied AI
              engineering and global impact. The best work happens when curiosity meets conviction
              and good people build together.
            </p>

            <button
              type="button"
              onClick={() => go("approach")}
              className="group mt-7 inline-flex cursor-pointer items-center gap-3.5 text-[#eef1e6]"
            >
              <span className="font-micro text-[10px] transition-colors group-hover:text-white">
                A little about my approach
              </span>
              <span className="circle-arrow">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>

        {/* 4-column hairline stat strip */}
        <div className="mt-20 grid grid-cols-2 border-t border-white/14 bg-[#050b08]/55 backdrop-blur-xs md:mt-24 md:grid-cols-4">
          {stats.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => go(s.target)}
              className={`group flex cursor-pointer flex-col justify-between border-b border-white/14 px-4 py-7 text-left transition-colors hover:bg-white/[0.04] md:px-6 ${
                idx > 0 ? "md:border-l md:border-l-white/14" : ""
              } ${idx % 2 === 1 ? "border-l border-l-white/14" : ""}`}
            >
              <div className="flex items-start justify-between">
                <span className="text-[clamp(2.4rem,3.6vw,3.4rem)] leading-none font-normal tracking-[-0.03em] text-[#f0f2ea]">
                  {s.value}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#b7c0b0]/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </div>
              <span className="font-micro mt-6 text-[9.5px] text-[#9fa99b] transition-colors group-hover:text-[#e5eadf]">
                {s.label}
              </span>
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
