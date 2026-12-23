import { ArrowUpRight } from "lucide-react";
import { AsteriskMark } from "../components/AsteriskMark";
import type { Settings } from "../lib/data";

export function Footer({ settings }: { settings: Settings }) {
  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const email = settings.email || "workaryan599@gmail.com";
  const github = settings.github || "https://github.com/gupta-aryan05";
  const linkedin = settings.linkedin || "https://www.linkedin.com/in/aryan-gupta-27403b37a/";

  return (
    <footer className="relative z-20 border-t border-white/14 bg-[#030706]">
      <div className="mx-auto w-full max-w-[1600px] px-6 pt-16 pb-10 md:px-10 md:pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start">
          {/* Left tagline */}
          <div className="md:col-span-7">
            <p className="font-micro text-[9.5px] text-[#95a092]">
              Aryan Gupta · Portfolio
            </p>
            <h2 className="mt-5 text-[clamp(2.4rem,4.6vw,4.1rem)] leading-[1.02] font-medium tracking-[-0.03em] text-[#f2f4ec]">
              Independent mind.
              <br />
              <span className="font-editorial text-[clamp(2.8rem,5.2vw,4.7rem)] text-[#cfd7c5]">
                Open to the
                <br />
                world.
              </span>
            </h2>
          </div>

          {/* Right 2-column links */}
          <div className="grid grid-cols-2 gap-10 pt-2 md:col-span-5 md:justify-self-end md:pt-24">
            <ul className="space-y-3 text-[12.5px] text-[#cdd5c6]">
              <li>
                <button
                  type="button"
                  onClick={() => go("top")}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go("certifications")}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Certifications
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go("projects")}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go("about")}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  About me
                </button>
              </li>
            </ul>

            <ul className="space-y-3 text-[12.5px] text-[#cdd5c6]">
              <li>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  Email <ArrowUpRight className="h-3 w-3 opacity-70" />
                </a>
              </li>
              <li>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  LinkedIn <ArrowUpRight className="h-3 w-3 opacity-70" />
                </a>
              </li>
              <li>
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  GitHub <ArrowUpRight className="h-3 w-3 opacity-70" />
                </a>
              </li>
              <li>
                <a
                  href="/admin"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  Admin <ArrowUpRight className="h-3 w-3 opacity-70" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Monumental ARYAN * wordmark matching reference footer */}
        <div className="mt-12 flex items-center justify-start gap-4 overflow-hidden select-none md:mt-16">
          <span className="text-[clamp(4.4rem,18.5vw,16.5rem)] leading-[0.82] font-medium tracking-[-0.04em] text-[#cad4be]">
            ARYAN
          </span>
          <AsteriskMark
            className="h-[clamp(3.6rem,14vw,12.5rem)] w-[clamp(3.6rem,14vw,12.5rem)] shrink-0 text-[#cad4be]"
            strokeWidth={6}
          />
        </div>
      </div>
    </footer>
  );
}
