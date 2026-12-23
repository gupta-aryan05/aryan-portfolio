import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";
import { SectionHead } from "../components/SectionHead";

export function Education() {
  return (
    <section id="education" className="px-6 py-20 md:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHead kicker="Education" title="Academic background" color="var(--color-gold)" />
        <motion.div initial={{ y: 30 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mt-10 flex flex-col gap-5 rounded-3xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) p-6 shadow-[6px_8px_0_0_oklch(0.10_0.03_290)] sm:flex-row sm:items-center md:p-8">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-(--color-gold)"><GraduationCap size={30} className="text-(--color-canvas)" /></span>
          <div className="flex-1">
            <h3 className="font-display text-2xl font-extrabold">B.Tech, Computer Science Engineering</h3>
            <p className="mt-1 text-(--color-ink)/80">Maharishi Markandeshwar University, Mullana, India</p>
            <p className="mt-3 text-sm text-(--color-ink)/55">Duration, expected graduation and CGPA: <span className="rounded bg-(--color-canvas) px-2 py-0.5">to be added</span></p>
          </div>
          <span className="self-start rounded-full bg-(--color-accent) px-4 py-1.5 font-display text-xs font-extrabold text-(--color-canvas) sm:self-center">In progress</span>
        </motion.div>
      </div>
    </section>
  );
}
