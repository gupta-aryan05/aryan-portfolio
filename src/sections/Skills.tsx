import { motion } from "motion/react";
import { SectionHead, stagger, cardIn } from "../components/SectionHead";
import { HalftoneDots, DoodleStar } from "../components/Doodles";

const GROUPS = [
  { title: "Programming", c: "--color-violet", items: ["Python", "C"] },
  { title: "Web Development", c: "--color-cyan", items: ["JavaScript", "HTML", "CSS"] },
  { title: "Computer Science Fundamentals", c: "--color-accent", items: ["Data Structures & Algorithms"] },
  { title: "Currently exploring", c: "--color-coral", items: ["Machine Learning", "Data Science", "Automation"] },
];

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden px-6 py-20 md:px-12">
      <HalftoneDots className="pointer-events-none absolute right-2 bottom-4 h-24 w-40 text-(--color-accent) opacity-25 md:right-12" />
      <DoodleStar className="pointer-events-none absolute top-4 left-[5%] h-5 w-5 text-(--color-cyan) opacity-70" />
      <div className="mx-auto max-w-6xl">
        <SectionHead kicker="Skills" title="Tools I work with" color="var(--color-cyan)" />
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mt-10 grid gap-6 sm:grid-cols-2">
          {GROUPS.map((g, i) => (
            <motion.div key={g.title} variants={cardIn} whileHover={{ y: -4 }} className={`rounded-3xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) p-6 shadow-[5px_6px_0_0_oklch(0.10_0.03_290)] ${i % 2 ? "rotate-[0.6deg]" : "-rotate-[0.6deg]"}`}>
              <h3 className="flex items-center gap-2 font-display text-lg font-extrabold">
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: `var(${g.c})` }} />
                {g.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className="rounded-full px-4 py-1.5 font-display text-sm font-extrabold text-(--color-canvas)" style={{ backgroundColor: `var(${g.c})` }}>{s}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
