import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Award, X } from "lucide-react";
import { fmtDate, safeHref, type Certificate } from "../lib/data";

export function Certificates({ items }: { items: Certificate[] }) {
  const real = items.filter((c) => !c.placeholder);
  const [selected, setSelected] = useState<Certificate | null>(null);
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    setImgErr(false);
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  if (real.length === 0) return null;

  return (
    <section
      id="certifications"
      className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pt-12 pb-24 md:px-10 md:pb-28"
    >
      <div className="flex items-center justify-between border-t border-white/14 pt-4 pb-8">
        <span className="font-micro text-[10px] text-[#cfd7c7]/85">
          Certifications &amp; credentials
        </span>
        <span className="font-micro text-[10px] text-[#b4beae]">
          {String(real.length).padStart(2, "0")} verified
        </span>
      </div>

      <div className="border-t border-white/14 bg-[#060c09]/45 backdrop-blur-xs">
        {real.map((cert, idx) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => setSelected(cert)}
            className="group grid w-full cursor-pointer grid-cols-12 items-center gap-2 border-b border-white/14 px-2 py-5 text-left transition-colors hover:bg-white/[0.04] md:px-4"
          >
            <span className="font-mono col-span-2 text-[10px] text-[#98a395] md:col-span-1">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <span className="col-span-8 text-[16px] font-medium tracking-tight text-[#eef1e6] transition-transform duration-300 group-hover:translate-x-1 md:col-span-6 md:text-[18px]">
              {cert.title}
            </span>
            <span className="col-span-4 hidden text-[12.5px] text-[#b9c2b5] md:block">
              {cert.issuer}
            </span>
            <span className="col-span-2 flex items-center justify-end gap-2 md:col-span-1">
              <span className="font-mono hidden text-[10px] text-[#9aa497] xl:inline">
                {cert.issueDate ? fmtDate(cert.issueDate) : ""}
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#d6ddcf]/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </span>
          </button>
        ))}
      </div>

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
                      className="mt-3 inline-flex items-center gap-1.5 border border-[#d1d9c4]/40 px-3 py-1.5 font-micro text-[9.5px] text-[#e8eedf] transition-colors hover:border-[#d1d9c4] hover:bg-[#d1d9c4] hover:text-[#060b08]"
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
                <div className="overflow-hidden border border-white/12 bg-black/40">
                  <img
                    src={selected.file}
                    alt={selected.title}
                    onError={() => setImgErr(true)}
                    className="max-h-[60vh] w-full object-contain"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-3 border border-white/12 bg-[#0b130f] px-6 py-12 text-center">
                  <Award className="h-8 w-8 text-[#d1d9c4]" />
                  <p className="text-sm text-[#d6ddcf]">Verified credential — {selected.issuer}</p>
                  {selected.issueDate && (
                    <p className="font-mono text-[11px] text-[#9aa497]">
                      Issued {fmtDate(selected.issueDate)}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
