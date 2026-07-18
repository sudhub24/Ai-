"use client";

import { Reveal } from "@/components/Reveal";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const features = [
  {
    n: "01",
    title: "PR Codas",
    body: "Turn diffs into a clear narrative: intent, risk, and merge readiness—written for humans who ship.",
  },
  {
    n: "02",
    title: "Decision briefs",
    body: "Collapse meetings and threads into a single editorial brief with owners, tradeoffs, and next moves.",
  },
  {
    n: "03",
    title: "Release composition",
    body: "Draft notes that sound like your product—not a changelog dump—ready for customers and internal records.",
  },
];

export function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const sideY = useTransform(scrollYProgress, [0, 1], ["-4%", "6%"]);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative bg-ink px-5 py-28 text-surface md:px-8 md:py-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <p className="mono text-[11px] uppercase tracking-[0.22em] text-signal">
            The instrument
          </p>
          <h2 className="display mt-4 max-w-3xl text-[clamp(2.4rem,6vw,4.6rem)] font-extrabold">
            Three surfaces. One finishing practice.
          </h2>
          <p className="mt-5 max-w-xl text-[1.1rem] leading-relaxed text-surface/65">
            dacoda sits where work ends—pull requests, decisions, and releases—
            and leaves behind something your team can actually ship.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <div className="spotlight-frame clip-notch relative aspect-[16/11] overflow-hidden">
              <motion.div style={{ y: imgY }} className="absolute inset-[-12%]">
                <Image
                  src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1800&q=80"
                  alt="Code under a focused spotlight — dacoda's working surface"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </motion.div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="spotlight-frame relative aspect-[4/5] overflow-hidden md:aspect-auto md:h-full md:min-h-[420px]">
              <motion.div style={{ y: sideY }} className="absolute inset-[-14%]">
                <Image
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80"
                  alt="Laptop in cool daylight — the quiet workstation"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </motion.div>
            </div>
          </Reveal>
        </div>

        <ul className="mt-20 grid gap-10 md:grid-cols-3 md:gap-8">
          {features.map((feature, i) => (
            <Reveal key={feature.n} delay={i * 0.08}>
              <li className="border-t border-white/15 pt-8">
                <motion.span
                  whileHover={{ x: 4 }}
                  className="mono inline-block text-[12px] text-signal"
                >
                  {feature.n}
                </motion.span>
                <h3 className="display mt-4 text-[1.75rem] font-bold leading-tight">
                  {feature.title}
                </h3>
                <p className="mt-3 text-[1.02rem] leading-relaxed text-surface/65">
                  {feature.body}
                </p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
