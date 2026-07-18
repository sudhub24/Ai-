"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { href: "#manifesto", label: "Manifesto" },
  { href: "#features", label: "Instrument" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,border-color] duration-500 ${
        scrolled
          ? "border-b border-[var(--rule)] bg-[rgba(245,246,248,0.78)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="display text-[1.35rem] font-extrabold tracking-[-0.04em] md:text-[1.5rem]">
          dacoda<span className="text-signal">.</span>ai
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="mono text-[11px] uppercase text-ink-soft transition-colors duration-300 hover:text-signal"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#pricing"
          className="group relative overflow-hidden bg-ink px-4 py-2.5 text-surface transition-transform duration-300 hover:-translate-y-0.5"
        >
          <span className="mono relative z-10 text-[11px] uppercase tracking-[0.14em]">
            Start free
          </span>
          <span className="absolute inset-0 origin-left scale-x-0 bg-signal transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
          <span className="mono absolute inset-0 z-10 flex items-center justify-center text-[11px] uppercase tracking-[0.14em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            Start free
          </span>
        </a>
      </nav>
    </motion.header>
  );
}
