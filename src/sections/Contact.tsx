import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { motion } from "motion/react";
import { API_ENABLED, call, type Settings } from "../lib/data";

export function Contact({ s }: { s: Settings }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot for bots
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "err">("idle");

  const emailAddr = s.email || "workaryan599@gmail.com";

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    // Silent drop if bot filled the hidden honeypot field
    if (website.trim()) {
      setStatus("sent");
      return;
    }
    const cleanName = name.trim().slice(0, 120);
    const cleanEmail = email.trim().slice(0, 160);
    const cleanMessage = message.trim().slice(0, 3000);
    if (!cleanName || !cleanMessage || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setStatus("err");
      return;
    }
    setStatus("sending");

    const openMailto = () => {
      window.location.href = `mailto:${emailAddr}?subject=${encodeURIComponent(
        `Portfolio inquiry from ${cleanName}`
      )}&body=${encodeURIComponent(`${cleanMessage}\n\n— ${cleanName} (${cleanEmail})`)}`;
      setStatus("sent");
    };

    if (!API_ENABLED) {
      openMailto();
      return;
    }

    try {
      await call("/contact", {
        method: "POST",
        body: JSON.stringify({ name: cleanName, email: cleanEmail, message: cleanMessage, website }),
      });
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      openMailto();
    }
  }

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pt-24 pb-28 md:px-10 md:pt-36 md:pb-36"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center text-center"
      >
        <div className="font-micro mb-7 flex items-center gap-2.5 text-[10px] text-[#d5dcce]/85">
          <span className="inline-block h-2 w-2 rounded-full bg-[#e4e9db]" />
          <span>04 / Let&rsquo;s talk</span>
        </div>

        <h2 className="max-w-4xl text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.98] font-medium tracking-[-0.03em] text-[#f2f4ec] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
          The next good idea
          <br />
          starts with{" "}
          <span className="font-editorial text-[clamp(3.2rem,7.2vw,6.4rem)] text-[#dde3d4]">
            hello.
          </span>
        </h2>

        <p className="mt-6 max-w-md text-[14.5px] leading-[1.65] text-[#dce2d5] drop-shadow-[0_2px_16px_rgba(0,0,0,0.92)]">
          Open to internships, AI collaborations, and ambitious web builds. Drop a note and
          let&rsquo;s build something meaningful.
        </p>

        {/* Minimal hairline contact form */}
        <form
          onSubmit={onSubmit}
          className="mt-12 w-full max-w-xl border border-white/14 bg-[#070d0a]/65 p-6 text-left backdrop-blur-md md:p-8"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Hidden anti-spam honeypot field */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
            />
            <label className="block">
              <span className="font-micro text-[9.5px] text-[#a5b0a2]">Name</span>
              <input
                type="text"
                required
                maxLength={120}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-2 w-full border-b border-white/20 bg-transparent py-2 text-[14px] text-[#eef1e6] placeholder:text-white/25 focus:border-[#d1d9c4] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="font-micro text-[9.5px] text-[#a5b0a2]">Email</span>
              <input
                type="email"
                required
                maxLength={160}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="mt-2 w-full border-b border-white/20 bg-transparent py-2 text-[14px] text-[#eef1e6] placeholder:text-white/25 focus:border-[#d1d9c4] focus:outline-none"
              />
            </label>
          </div>
          <label className="mt-6 block">
            <span className="font-micro text-[9.5px] text-[#a5b0a2]">Message</span>
            <textarea
              required
              rows={3}
              maxLength={3000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the idea, role, or project..."
              className="mt-2 w-full resize-none border-b border-white/20 bg-transparent py-2 text-[14px] text-[#eef1e6] placeholder:text-white/25 focus:border-[#d1d9c4] focus:outline-none"
            />
          </label>
          {status === "err" && (
            <p className="mt-3 text-xs text-red-300">
              Please enter your name, a valid email address, and a message.
            </p>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <a
              href={`mailto:${emailAddr}`}
              className="font-mono text-[11px] text-[#9ea99b] transition-colors hover:text-white"
            >
              {emailAddr}
            </a>
            <button
              type="submit"
              disabled={status === "sending"}
              className="group inline-flex cursor-pointer items-center gap-3 border border-[#d1d9c4]/70 bg-[#d1d9c4] px-5 py-2.5 font-micro text-[10px] font-medium text-[#060b08] transition-colors hover:bg-white disabled:opacity-60"
            >
              {status === "sent" ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Message sent
                </>
              ) : status === "sending" ? (
                "Sending..."
              ) : (
                <>
                  Send message <ArrowUpRight className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
