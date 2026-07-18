"use client";

import { Reveal } from "@/components/Reveal";
import { motion } from "framer-motion";

const quotes = [
  {
    quote:
      "dacoda turned our release notes from an afterthought into something people actually read. It feels like we hired an editor who never sleeps.",
    name: "Maya Chen",
    role: "VP Engineering, Northline",
  },
  {
    quote:
      "The PR codas are ruthless in the best way—short, attributed, and somehow still warm. Our review cycle dropped by a day.",
    name: "Jonas Hale",
    role: "Staff Engineer, Kiteworks",
  },
  {
    quote:
      "We stopped treating AI like a novelty and started treating it like a finishing instrument. That shift alone was worth the seat.",
    name: "Priya Nair",
    role: "Head of Product, Orchard",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <p className="mono text-[11px] uppercase tracking-[0.22em] text-field-soft">
            Field notes
          </p>
          <h2 className="display mt-4 max-w-2xl text-[clamp(2.4rem,6vw,4.2rem)] font-extrabold">
            Teams who finish louder.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {quotes.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.08}>
              <motion.blockquote
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col border-t-2 border-signal pt-8"
              >
                <p className="flex-1 text-[1.15rem] italic leading-relaxed text-ink">
                  “{item.quote}”
                </p>
                <footer className="mt-8">
                  <cite className="display not-italic text-[1.15rem] font-bold">
                    {item.name}
                  </cite>
                  <p className="mono mt-1 text-[11px] uppercase tracking-[0.14em] text-ink-soft">
                    {item.role}
                  </p>
                </footer>
              </motion.blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
