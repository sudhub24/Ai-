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
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,border-color,color] duration-500 ${
        scrolled
          ? "border-b border-[var(--rule)] bg-[rgba(245,246,248,0.84)] text-ink backdrop-blur-xl"
          : "border-b border-transparent bg-transparent text-white"
      }`}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 md:px-8">
        <a
          href="#top"
          className="display text-[1.35rem] font-extrabold tracking-[-0.04em] md:text-[1.5rem]"
        >
          dacoda<span className="text-signal">.</span>ai
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`mono text-[11px] uppercase tracking-[0.04em] transition-colors duration-300 hover:text-signal ${
                  scrolled ? "text-ink-soft" : "text-white/70"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <motion.a
          href="#pricing"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="mono px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] transition-colors duration-300"
          style={
            scrolled
              ? { backgroundColor: "#0c1219", color: "#ffffff" }
              : { backgroundColor: "#ffffff", color: "#0c1219" }
          }
        >
          Start free
        </motion.a>
      </nav>
    </motion.header>
  );
}
