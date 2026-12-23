import { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { AsteriskMark } from "../components/AsteriskMark";
import type { Settings } from "../lib/data";

export function Nav({ settings }: { settings: Settings }) {
  const [open, setOpen] = useState(false);

  const jump = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className="nav-glass fixed inset-x-0 top-0 z-50">
        <div className="mx-auto grid max-w-[1600px] grid-cols-3 items-start px-6 pt-5 pb-3.5 md:px-10">
          {/* Left */}
          <div className="flex items-center pt-1">
            <button
              type="button"
              onClick={() => jump("certifications")}
              className="font-micro cursor-pointer text-[11px] text-[#dce1d5]/90 transition-colors hover:text-white"
            >
              Certifications
            </button>
          </div>

          {/* Center Brand + sub-links */}
          <div className="flex flex-col items-center text-center">
            <button
              type="button"
              onClick={() => jump("top")}
              className="group flex cursor-pointer items-center gap-2.5 text-[#f2f4ec]"
            >
              <span className="text-[19px] font-semibold tracking-[0.14em] uppercase md:text-[21px]">
                ARYAN
              </span>
              <AsteriskMark
                className="h-3.5 w-3.5 text-[#d1d9c4] transition-transform duration-700 group-hover:rotate-90"
                strokeWidth={9}
              />
            </button>
            <div className="mt-2 flex items-center gap-3 text-[11px] text-[#c7cec0]/80">
              <button
                type="button"
                onClick={() => jump("about")}
                className="cursor-pointer transition-colors hover:text-white"
              >
                About me
              </button>
              <span className="text-white/30">·</span>
              <button
                type="button"
                onClick={() => jump("contact")}
                className="inline-flex cursor-pointer items-center gap-0.5 transition-colors hover:text-white"
              >
                Let&rsquo;s talk
                <ArrowUpRight className="h-3 w-3 opacity-80" />
              </button>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center justify-end gap-6 pt-1">
            <button
              type="button"
              onClick={() => jump("projects")}
              className="font-micro hidden cursor-pointer text-[11px] text-[#dce1d5]/90 transition-colors hover:text-white sm:inline-flex"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="group flex h-7 w-7 cursor-pointer flex-col items-end justify-center gap-[6px]"
            >
              <span className="block h-[1px] w-6 bg-[#eef1e6]/85 transition-transform duration-300 group-hover:w-5" />
              <span className="block h-[1px] w-4 bg-[#eef1e6]/85 transition-all duration-300 group-hover:w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Navigation Overlay */}
      {open && (
        <div className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#050a07]/95 px-8 py-8 backdrop-blur-xl md:px-14">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-[#f2f4ec]">
              <span className="text-lg font-semibold tracking-[0.14em] uppercase">ARYAN</span>
              <AsteriskMark className="h-3.5 w-3.5 text-[#d1d9c4]" strokeWidth={9} />
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="circle-arrow !h-10 !w-10 cursor-pointer text-[#eef1e6]"
              aria-label="Close menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-3">
            {[
              ["01", "Home", "top"],
              ["02", "About me", "about"],
              ["03", "Motion lab", "motion-lab"],
              ["04", "Selected work", "projects"],
              ["05", "Depth gallery", "portfolio-showcase"],
              ["06", "The approach", "approach"],
              ["07", "Certifications", "certifications"],
              ["08", "Let's talk", "contact"],
            ].map(([num, label, id]) => (
              <button
                key={id}
                type="button"
                onClick={() => jump(id)}
                className="group flex cursor-pointer items-baseline gap-6 border-b border-white/10 py-3.5 text-left transition-colors hover:border-white/30"
              >
                <span className="font-mono text-xs text-[#7d887a]">{num}</span>
                <span className="text-3xl font-medium tracking-tight text-[#eef1e6] transition-transform duration-300 group-hover:translate-x-2 md:text-5xl">
                  {label}
                </span>
              </button>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-micro text-[#95a092]">
            <span>{settings.location || "Ambala, India"}</span>
            <div className="flex items-center gap-6">
              <a
                href={settings.github || "https://github.com/gupta-aryan05"}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                GitHub ↗
              </a>
              <a
                href={settings.linkedin || "https://www.linkedin.com/in/aryan-gupta-27403b37a/"}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                LinkedIn ↗
              </a>
              <a href="/admin" className="hover:text-white">
                Admin ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
