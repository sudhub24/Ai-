"use client";

import { Reveal } from "@/components/Reveal";
import { FormEvent, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setStatus("success");
      setMessage(data.message);
      setForm({ name: "", email: "", company: "", message: "" });
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Unable to send message");
    }
  }

  return (
    <section id="contact" className="px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto grid max-w-[1200px] gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="mono text-[11px] uppercase tracking-[0.22em] text-field-soft">
            Contact
          </p>
          <h2 className="display mt-4 text-[clamp(2.4rem,5.5vw,4rem)] font-extrabold leading-[1.02]">
            Tell us what you’re finishing.
          </h2>
          <p className="mt-5 max-w-md text-[1.08rem] leading-relaxed text-ink-soft">
            Orchestra inquiries, partnerships, or a sharp question about how
            dacoda fits your stack—send a note. We reply within one business day.
          </p>
          <p className="mono mt-10 text-[11px] uppercase tracking-[0.16em] text-ink">
            hello@dacoda.ai
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
            <label className="sm:col-span-1">
              <span className="mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                Name
              </span>
              <input
                required
                className="field mt-1"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                disabled={status === "loading"}
              />
            </label>
            <label className="sm:col-span-1">
              <span className="mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                Email
              </span>
              <input
                type="email"
                required
                className="field mt-1"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                disabled={status === "loading"}
              />
            </label>
            <label className="sm:col-span-2">
              <span className="mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                Company
              </span>
              <input
                className="field mt-1"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                disabled={status === "loading"}
              />
            </label>
            <label className="sm:col-span-2">
              <span className="mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                Message
              </span>
              <textarea
                required
                rows={4}
                className="field mt-1 resize-none"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                disabled={status === "loading"}
              />
            </label>

            <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                disabled={status === "loading"}
                className="group relative overflow-hidden bg-signal px-7 py-3.5 text-white disabled:opacity-60"
              >
                <span className="mono relative z-10 text-[11px] uppercase tracking-[0.16em]">
                  {status === "loading" ? "Sending…" : "Send message"}
                </span>
                <span className="absolute inset-0 translate-y-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
              </motion.button>

              <AnimatePresence mode="wait">
                {message && (
                  <motion.p
                    key={message}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className={`mono text-[11px] uppercase tracking-[0.14em] ${
                      status === "error" ? "text-signal" : "text-field-soft"
                    }`}
                  >
                    {message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
