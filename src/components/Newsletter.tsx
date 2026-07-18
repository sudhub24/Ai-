"use client";

import { Reveal } from "@/components/Reveal";
import { FormEvent, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setStatus("success");
      setMessage(data.message);
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Unable to subscribe");
    }
  }

  return (
    <section id="newsletter" className="px-5 py-24 md:px-8 md:py-28">
      <div className="mx-auto max-w-[900px]">
        <Reveal>
          <div className="border border-[var(--rule)] bg-[rgba(245,246,248,0.65)] px-6 py-12 md:px-12 md:py-16">
            <p className="mono text-[11px] uppercase tracking-[0.22em] text-field-soft">
              Dispatch
            </p>
            <h2 className="display mt-4 text-[clamp(2rem,5vw,3.4rem)] font-extrabold leading-[1.05]">
              A monthly coda in your inbox.
            </h2>
            <p className="mt-4 max-w-lg text-[1.05rem] leading-relaxed text-ink-soft">
              Product craft, finishing rituals, and one sharp idea—no filler,
              no growth-hack theater.
            </p>

            <form onSubmit={onSubmit} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-end">
              <label className="flex-1">
                <span className="mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                  Email
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="field mt-1"
                  disabled={status === "loading"}
                />
              </label>
              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                disabled={status === "loading"}
                className="group relative overflow-hidden bg-ink px-6 py-3.5 text-surface disabled:opacity-60"
              >
                <span className="mono relative z-10 text-[11px] uppercase tracking-[0.16em]">
                  {status === "loading" ? "Sending…" : "Subscribe"}
                </span>
                <span className="absolute inset-0 origin-left scale-x-0 bg-signal transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
              </motion.button>
            </form>

            <AnimatePresence mode="wait">
              {message && (
                <motion.p
                  key={message}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`mt-4 mono text-[11px] uppercase tracking-[0.14em] ${
                    status === "error" ? "text-signal" : "text-field-soft"
                  }`}
                >
                  {message}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
