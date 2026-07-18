"use client";

import { Reveal } from "@/components/Reveal";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const chapters = [
  {
    n: "01",
    title: "Finish is a craft",
    body: "Most AI tools start conversations. dacoda ends them—compressing sprawling work into a decisive coda your team can ship.",
  },
  {
    n: "02",
    title: "Signal over spectacle",
    body: "No prompt theater. No dashboard noise. Just the narrative of what changed, what risks remain, and what to do next.",
  },
  {
    n: "03",
    title: "Editorial by default",
    body: "Every output is structured like a finished piece: numbered, attributed, and ready for the record—not a chat log to excavate.",
  },
  {
    n: "04",
    title: "Human remains conductor",
    body: "You set tempo and taste. dacoda holds the arrangement—reviews, decisions, and release notes in one continuous instrument.",
  },
];

export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      id="manifesto"
      ref={ref}
      className="relative overflow-hidden px-5 py-28 md:px-8 md:py-36"
    >
      <motion.div
        style={{ y }}
        className="pointer-events-none absolute -right-16 top-24 display text-[clamp(8rem,22vw,18rem)] font-extrabold leading-none text-ink/[0.04]"
        aria-hidden
      >
        CODA
      </motion.div>

      <div className="mx-auto max-w-[1100px]">
        <Reveal>
          <p className="mono text-[11px] uppercase tracking-[0.22em] text-field-soft">
            Manifesto
          </p>
          <h2 className="display mt-4 max-w-2xl text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold">
            Numbered chapters for a quieter kind of intelligence.
          </h2>
        </Reveal>

        <ol className="mt-20 space-y-0">
          {chapters.map((chapter, i) => (
            <Reveal key={chapter.n} delay={i * 0.06}>
              <li className="group grid gap-6 border-t border-[var(--rule)] py-10 md:grid-cols-[120px_1fr_1.2fr] md:gap-10 md:py-14">
                <span className="mono text-[13px] text-signal transition-transform duration-500 group-hover:translate-x-1">
                  {chapter.n}
                </span>
                <h3 className="display text-[clamp(1.6rem,3vw,2.35rem)] font-bold leading-[1.05]">
                  {chapter.title}
                </h3>
                <p className="max-w-md text-[1.05rem] leading-relaxed text-ink-soft md:justify-self-end">
                  {chapter.body}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
