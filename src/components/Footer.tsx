"use client";

import { motion } from "framer-motion";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Instrument", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Manifesto", href: "#manifesto" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Contact", href: "#contact" },
      { label: "Dispatch", href: "#newsletter" },
      { label: "Careers", href: "#contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Security", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--rule)] bg-ink px-5 pb-10 pt-20 text-surface md:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="max-w-md">
            <a href="#top" className="display text-[2rem] font-extrabold tracking-[-0.04em]">
              dacoda<span className="text-signal">.</span>ai
            </a>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-surface/60">
              The decisive finish for every workflow. Built for teams who treat
              shipping like an editorial practice.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 sm:gap-14">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="mono text-[10px] uppercase tracking-[0.2em] text-surface/40">
                  {col.title}
                </p>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[0.98rem] text-surface/75 transition-colors hover:text-signal"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="display mt-20 text-[clamp(3.5rem,14vw,11rem)] font-extrabold leading-[0.85] tracking-[-0.05em] text-surface/[0.07]"
          aria-hidden
        >
          finish loud
        </motion.p>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-[10px] uppercase tracking-[0.16em] text-surface/40">
            © {new Date().getFullYear()} dacoda.ai — All rights reserved
          </p>
          <p className="mono text-[10px] uppercase tracking-[0.16em] text-surface/40">
            Crafted with momentum
          </p>
        </div>
      </div>
    </footer>
  );
}
