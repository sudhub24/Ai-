"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const lines = [
  { text: "dacoda.ai", className: "display text-[clamp(3.4rem,12vw,9.5rem)] font-extrabold text-surface" },
  { text: "The decisive finish", className: "display text-[clamp(1.6rem,4.2vw,3.4rem)] font-semibold text-surface/95" },
  { text: "for every workflow.", className: "display text-[clamp(1.6rem,4.2vw,3.4rem)] font-semibold text-surface/95" },
];

export function Hero() {
  const [revealed, setRevealed] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 120, damping: 18 });
  const springY = useSpring(rotateY, { stiffness: 120, damping: 18 });
  const transform = useMotionTemplate`perspective(1200px) rotateX(${springX}deg) rotateY(${springY}deg)`;

  useEffect(() => {
    const t = window.setTimeout(() => setRevealed(true), 180);
    return () => window.clearTimeout(t);
  }, []);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 10);
    rotateX.set((0.5 - py) * 8);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      {/* Full-bleed product photography plane */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=2400&q=80"
          alt="Developer workspace bathed in cool daylight — code as craft"
          fill
          priority
          className="object-cover object-center scale-[1.04]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(12,18,25,0.88)_0%,rgba(12,18,25,0.72)_42%,rgba(26,74,68,0.45)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(227,45,38,0.18),transparent_50%)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-20">
        <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="mb-6 flex flex-col gap-1">
              {lines.map((line, i) => (
                <span
                  key={line.text}
                  className={`line-mask ${revealed ? "is-revealed" : ""}`}
                  style={{ transitionDelay: `${i * 0.14 + 0.05}s` }}
                >
                  <span
                    className={line.className}
                    style={{
                      transitionDelay: `${i * 0.14 + 0.05}s`,
                    }}
                  >
                    {line.text}
                  </span>
                </span>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-md text-[1.05rem] leading-relaxed text-surface/80 md:text-[1.15rem]"
            >
              The AI instrument that writes the coda—reviews, decisions, and
              release clarity, finished with editorial precision.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.25, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#pricing"
                className="group relative inline-flex items-center overflow-hidden bg-signal px-6 py-3.5 text-white"
              >
                <span className="mono relative z-10 text-[12px] uppercase tracking-[0.16em]">
                  Compose your coda
                </span>
                <span className="absolute inset-0 translate-y-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
              </a>
              <a
                href="#manifesto"
                className="mono text-[12px] uppercase tracking-[0.16em] text-surface/75 underline decoration-surface/30 underline-offset-8 transition-colors hover:text-surface"
              >
                Read the manifesto
              </a>
            </motion.div>
          </div>

          {/* Subtle 3D product moment — clipped frame, no floating badges */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            <motion.div
              ref={frameRef}
              onMouseMove={onMove}
              onMouseLeave={onLeave}
              style={{ transform, transformStyle: "preserve-3d" }}
              className="spotlight-frame clip-diag relative aspect-[4/5] w-full max-w-[420px] justify-self-end will-change-transform"
            >
              <Image
                src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80"
                alt="dacoda product surface — focused code under cool light"
                fill
                className="object-cover"
                sizes="420px"
              />
              <div
                className="absolute inset-x-6 bottom-8 z-20 border border-white/15 bg-[rgba(12,18,25,0.55)] p-5 backdrop-blur-md"
                style={{ transform: "translateZ(40px)" }}
              >
                <p className="mono text-[10px] uppercase tracking-[0.2em] text-white/55">
                  Live coda · PR #1482
                </p>
                <p className="mt-2 font-serif text-[1.05rem] leading-snug text-white">
                  Merge when the narrative holds. Three risks resolved. Release note drafted.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7, duration: 0.8 }}
          className="mt-14 flex items-center justify-between border-t border-white/15 pt-5"
        >
          <p className="mono text-[10px] uppercase tracking-[0.22em] text-surface/50">
            01 — On load
          </p>
          <p className="mono text-[10px] uppercase tracking-[0.22em] text-surface/50">
            Scroll to continue
          </p>
        </motion.div>
      </div>
    </section>
  );
}
