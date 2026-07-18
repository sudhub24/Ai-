import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

const links = [
  { href: "#manifesto", label: "Manifesto" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => {
    setCompact(value > 40);
  });

  return (
    <motion.header
      className={`nav${compact ? " nav--compact" : ""}`}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1.6 }}
    >
      <div className="nav__inner container">
        <a className="nav__brand" href="#top" aria-label="dacoda.ai home">
          dacoda<span>.ai</span>
        </a>
        <nav className="nav__links" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--signal nav__cta" href="#newsletter">
          Start free
          <span className="btn__arrow" aria-hidden>
            →
          </span>
        </a>
      </div>
    </motion.header>
  );
}
