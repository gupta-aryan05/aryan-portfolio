import { motion } from "motion/react";
import { ScribbleUnderline } from "./Doodles";

export function SectionHead({ kicker, title, color = "var(--color-accent)", sub }: { kicker: string; title: string; color?: string; sub?: string }) {
  return (
    <motion.div initial={{ y: 24 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
      <p className="font-display text-sm font-extrabold uppercase tracking-widest text-(--color-accent)">&#9673; {kicker}</p>
      <h2 className="relative mt-2 inline-block font-display text-3xl font-extrabold tracking-tight md:text-4xl">
        {title}
        <ScribbleUnderline className="absolute -bottom-2 left-0 h-3 w-full" color={color} />
      </h2>
      {sub && <p className="mt-5 max-w-2xl text-(--color-ink)/70">{sub}</p>}
    </motion.div>
  );
}

export const cardIn = {
  hidden: { y: 36 },
  show: { y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};
export const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
