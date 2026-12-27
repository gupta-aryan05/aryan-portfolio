import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Award, X } from "lucide-react";
import { fmtDate, safeHref, type Certificate } from "../lib/data";

function badgeFor(cert: Certificate): string {
  const s = `${cert.title} ${cert.issuer}`.toLowerCase();
  if (s.includes("claude")) return "Anthropic Certified";
  if (s.includes("deloitte")) return "Industry Simulation";
  if (s.includes("microsoft")) return "Microsoft Lab";
  if (s.includes("gdg") || s.includes("google")) return "GDGoC Event";
  if (s.includes("codestorm") || s.includes("innovathon")) return "Hackathon";
  return "Verified Credential";
}

export function CertificationsPage({ items }: { items: Certificate[] }) {
  const real = useMemo(() => items.filter((c) => !c.placeholder), [items]);
  const issuers = useMemo(
    () => ["All credentials", ...Array.from(new Set(real.map((c) => badgeFor(c))))],
    [real]
  );

  const [filter, setFilter] = useState("All credentials");
  const [selected, setSelected] = useState<Certificate | null>(null);
  const [imgErr, setImgErr] = useState(false);

  const filtered = useMemo(
    () => (filter === "All credentials" ? real : real.filter((c) => badgeFor(c) === filter)),
    [real, filter]
  );

  useEffect(() => {
    setImgErr(false);
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="relative z-10 mx-auto min-h-screen w-full max-w-[1600px] px-6 pt-32 pb-24 md:px-10 md:pt-36">
      {/* Header matching screenshot */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="font-micro mb-5 flex items-center gap-2 text-[10px] text-[#cfd6c6]/80">
            <span>+</span>
            <span>Curiosity is a practice</span>
          </p>
          <h1 className="text-[clamp(2.9rem,6.5vw,5.4rem)] leading-[0.96] font-normal tracking-[-0.035em] text-[#eef1e6]">
            Always learning.
          </h1>
        </div>
        <div className="lg:col-span-4 lg:pb-2">
          <p className="max-w-xs text-[13.5px] leading-[1.65] text-[#c0c9ba] lg:ml-auto">
            Verified qualifications and technical accomplishments across applied AI, data
            analytics, hackathons, and software engineering.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/14 pt-5 pb-10">
        <span className="font-micro text-[10.5px] text-[#c7cfc0]/85">
          The learning collection / {pad(filtered.length)}
        </span>

        <label className="flex items-center gap-2.5 text-[12px] text-[#9ea89b]">
          <span>Explore</span>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="cursor-pointer border border-white/18 bg-[#08100c]/90 px-3.5 py-2 text-[12.5px] text-[#eef1e6] outline-none hover:border-white/35"
          >
            {issuers.map((i) => (
              <option key={i} value={i} className="bg-[#08100c]">
                {i}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* 2-Column Rounded Glass Cards Grid with full crisp certificate preview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {filtered.map((cert, idx) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => setSelected(cert)}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/14 bg-[#070f0c]/75 p-6 text-left backdrop-blur-sm transition-colors hover:border-white/32 md:p-8"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-micro text-[9.5px] text-[#a5b0a2]">{cert.issuer}</span>
              <span className="font-mono text-[10px] text-[#8f9b8c]">
                {pad(idx + 1)} / {pad(filtered.length)}
              </span>
            </div>

            <h2 className="mt-3 text-[clamp(1.6rem,2.6vw,2.15rem)] leading-[1.12] font-medium tracking-[-0.02em] text-[#f2f4ec]">
              {cert.title}
            </h2>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-medium text-[#d8e0d1]">
                {badgeFor(cert)}
              </span>
              {cert.issueDate && (
                <span className="font-mono text-[10px] text-[#98a395]">
                  {fmtDate(cert.issueDate)}
                </span>
              )}
            </div>

            <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/12 bg-black/40">
              {cert.file ? (
                <img
                  src={cert.file}
                  alt={cert.title}
                  loading="lazy"
                  className="h-full w-full object-contain bg-white transition-transform duration-500 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Award className="h-10 w-10 text-[#d1d9c4]" />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Preview Modal */}
      {selected &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
            onClick={() => setSelected(null)}
          >
            <div
              className="relative w-full max-w-2xl border border-white/18 bg-[#080f0c] p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="font-micro text-[9.5px] text-[#b8c2b2]">{selected.issuer}</p>
                  <h3 className="mt-1 text-xl font-medium text-[#f2f4ec]">{selected.title}</h3>
                  {selected.credentialId && (
                    <p className="mt-1 font-mono text-[11px] text-[#9aa497]">
                      ID: {selected.credentialId}
                    </p>
                  )}
                  {safeHref(selected.verifyUrl) && (
                    <a
                      href={safeHref(selected.verifyUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 border border-[#d1d9c4]/40 px-3 py-1.5 font-micro text-[9.5px] text-[#e8eedf] hover:bg-[#d1d9c4] hover:text-[#060b08]"
                    >
                      Verify credential <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="circle-arrow !h-8 !w-8 shrink-0 cursor-pointer text-[#eef1e6]"
                  aria-label="Close certificate preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {selected.file && !imgErr ? (
                <div className="overflow-hidden border border-white/12 bg-white">
                  <img
                    src={selected.file}
                    alt={selected.title}
                    onError={() => setImgErr(true)}
                    className="max-h-[62vh] w-full object-contain"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-3 border border-white/12 bg-[#0b130f] px-6 py-12 text-center">
                  <Award className="h-8 w-8 text-[#d1d9c4]" />
                  <p className="text-sm text-[#d6ddcf]">Verified credential — {selected.issuer}</p>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
