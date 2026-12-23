import { useState } from "react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { motion } from "motion/react";

const PILLARS = [
  {
    num: "01",
    title: "Venture building",
    tag: "STRATEGY / VALIDATION",
    detail:
      "I start from real user friction, map the smallest useful prototype, and iterate in public instead of waiting for perfection.",
  },
  {
    num: "02",
    title: "Product thinking",
    tag: "PRODUCT / EXPERIENCE",
    detail:
      "Good interfaces stay calm under complexity. I care about clear hierarchy, guardrails, and interactions that earn trust on the first click.",
  },
  {
    num: "03",
    title: "Applied AI & systems",
    tag: "GEMINI / PYTHON / ML",
    detail:
      "Turning unstructured text, images, and messy inputs into schema-verified, grounded outputs with reliable fallbacks and clear audit trails.",
  },
  {
    num: "04",
    title: "Hands-on engineering",
    tag: "REACT / NODE / ALGORITHMS",
    detail:
      "Strong fundamentals in C, Python, DSA, TypeScript, and Express — shipping clean full-stack applications end to end.",
  },
];

export function Approach() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section
      id="approach"
      className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pt-20 pb-24 md:px-10 md:pt-28 md:pb-32"
    >
      {/* Top index hairline */}
      <div className="flex items-center justify-between border-t border-white/14 pt-4 pb-12">
        <div className="font-micro flex items-center gap-2.5 text-[10px] text-[#c7cfc0]/80">
          <span className="inline-block h-2.5 w-2.5 rounded-full border border-[#c7cfc0]/60 bg-gradient-to-r from-[#eef1e6] via-[#eef1e6] to-transparent" />
          <span>03 / How I think &amp; build</span>
        </div>
        <span className="font-micro text-[10px] text-[#a7b1a3]/70">The approach</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 gap-8 pb-16 lg:grid-cols-12 lg:items-end"
      >
        <div className="lg:col-span-8">
          <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] font-medium tracking-[-0.03em] text-[#f2f4ec]">
            Thoughtful by nature.
            <br />
            <span className="font-editorial text-[clamp(2.9rem,5.5vw,5rem)] text-[#dde3d4]">
              Hands-on by choice.
            </span>
          </h2>
        </div>
        <div className="lg:col-span-4 lg:flex lg:justify-end">
          <p className="max-w-[300px] text-[13.5px] leading-[1.65] text-[#adb6a8]">
            The space between &ldquo;what if&rdquo; and &ldquo;what&rsquo;s next&rdquo; is where I
            feel most at home.
          </p>
        </div>
      </motion.div>

      {/* Hairline Accordion Rows */}
      <div className="border-t border-white/14 bg-[#050b08]/50 backdrop-blur-xs">
        {PILLARS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.num} className="border-b border-white/14">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="group grid w-full cursor-pointer grid-cols-12 items-center py-7 text-left transition-colors hover:bg-white/[0.025] md:py-8"
              >
                <span className="font-mono col-span-2 text-[10.5px] text-[#838e80] md:col-span-1">
                  {item.num}
                </span>
                <span className="col-span-8 text-2xl font-normal tracking-tight text-[#eef1e6] transition-transform duration-300 group-hover:translate-x-1 md:col-span-7 md:text-[32px]">
                  {item.title}
                </span>
                <span className="font-micro col-span-3 hidden text-right text-[9.5px] text-[#98a395] md:block">
                  {item.tag}
                </span>
                <span className="col-span-2 flex justify-end md:col-span-1">
                  {isOpen ? (
                    <Minus className="h-4 w-4 text-[#eef1e6]" />
                  ) : (
                    <Plus className="h-4 w-4 text-[#c5cdc0]/80 transition-transform duration-300 group-hover:rotate-90" />
                  )}
                </span>
              </button>
              {isOpen && (
                <div className="grid grid-cols-12 pb-7">
                  <div className="col-span-2 md:col-span-1" />
                  <p className="col-span-10 max-w-2xl text-[14.5px] leading-[1.7] text-[#b8c1b3] md:col-span-7">
                    {item.detail}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom strip linking to learning/certifications */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
        <div className="flex items-center gap-2.5 text-[12.5px] text-[#c5cdc0]/85">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#e4e9db]" />
          <span>Always a student. Always building.</span>
        </div>
        <button
          type="button"
          onClick={() =>
            document.getElementById("certifications")?.scrollIntoView({ behavior: "smooth" })
          }
          className="group inline-flex cursor-pointer items-center gap-3 font-micro text-[10px] text-[#dfe5d8]"
        >
          <span>Explore my learning</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </section>
  );
}
