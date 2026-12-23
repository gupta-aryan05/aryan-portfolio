import { motion } from "motion/react";
import { Briefcase, Trophy, Wrench, Lightbulb, ExternalLink } from "lucide-react";
import { SectionHead } from "../components/SectionHead";
import { fmtDate, type Experience as Exp } from "../lib/data";

const ICON: Record<string, typeof Briefcase> = { Internship: Briefcase, Hackathon: Lightbulb, Workshop: Wrench, Achievement: Trophy };
const COL: Record<string, string> = { Internship: "--color-violet", Hackathon: "--color-coral", Workshop: "--color-cyan", Achievement: "--color-gold" };

export function Experience({ items }: { items: Exp[] }) {
  return (
    <section id="experience" className="px-6 py-20 md:px-12">
      <div className="mx-auto max-w-4xl">
        <SectionHead kicker="Experience" title="Internships, hackathons & more" color="var(--color-coral)" />
        <div className="relative mt-12 border-l-2 border-dashed border-(--color-ink)/20 pl-8">
          {items.map((e) => {
            const I = ICON[e.type] ?? Briefcase; const c = COL[e.type] ?? "--color-accent";
            return (
              <motion.div key={e.id} initial={{ x: -20 }} whileInView={{ x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }} className="relative mb-8 rounded-3xl bg-(--color-canvas-raised) p-6 shadow-[5px_6px_0_0_oklch(0.10_0.03_290)]">
                <span className="absolute top-6 -left-[3.1rem] flex h-9 w-9 items-center justify-center rounded-full ring-4 ring-(--color-canvas)" style={{ backgroundColor: `var(${c})` }}><I size={16} className="text-(--color-canvas)" /></span>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full px-3 py-0.5 font-display text-[11px] font-extrabold text-(--color-canvas)" style={{ backgroundColor: `var(${c})` }}>{e.type}</span>
                  <span className="text-xs text-(--color-ink)/50">{e.start ? `${fmtDate(e.start)}${e.end ? ` – ${fmtDate(e.end)}` : ""}` : "Dates: to be added"}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-extrabold">{e.title}</h3>
                {e.org && <p className="text-sm text-(--color-ink)/70">{e.org}</p>}
                {e.description && <p className="mt-3 text-sm text-(--color-ink)/75">{e.description}</p>}
                {e.link && <a href={e.link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-(--color-accent)"><ExternalLink size={14} /> Learn more</a>}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
