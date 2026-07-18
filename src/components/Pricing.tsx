"use client";

import { Reveal } from "@/components/Reveal";
import { motion } from "framer-motion";

const tiers = [
  {
    name: "Studio",
    price: "0",
    cadence: "forever",
    desc: "For solo builders composing their first codas.",
    features: ["40 coda runs / month", "PR narrative drafts", "Email support"],
    cta: "Begin free",
    featured: false,
  },
  {
    name: "Ensemble",
    price: "49",
    cadence: "/ seat / mo",
    desc: "For teams that ship weekly and need a shared editorial voice.",
    features: [
      "Unlimited coda runs",
      "Decision briefs + release notes",
      "GitHub & Linear sync",
      "Shared style guide",
    ],
    cta: "Start Ensemble",
    featured: true,
  },
  {
    name: "Orchestra",
    price: "Custom",
    cadence: "",
    desc: "For organizations that need provenance, SSO, and private models.",
    features: [
      "SSO & audit trails",
      "Private deployment",
      "Custom evaluation harness",
      "Dedicated success partner",
    ],
    cta: "Talk to us",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <p className="mono text-[11px] uppercase tracking-[0.22em] text-field-soft">
            Pricing
          </p>
          <h2 className="display mt-4 max-w-2xl text-[clamp(2.4rem,6vw,4.4rem)] font-extrabold">
            Transparent tiers. No theater.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className={`flex h-full flex-col border p-8 md:p-9 ${
                  tier.featured
                    ? "border-signal bg-ink text-surface"
                    : "border-[var(--rule)] bg-[rgba(245,246,248,0.55)]"
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="display text-[1.65rem] font-bold">{tier.name}</h3>
                  {tier.featured && (
                    <span className="mono text-[10px] uppercase tracking-[0.18em] text-signal">
                      Most chosen
                    </span>
                  )}
                </div>
                <p
                  className={`mt-3 text-[0.98rem] leading-relaxed ${
                    tier.featured ? "text-surface/65" : "text-ink-soft"
                  }`}
                >
                  {tier.desc}
                </p>

                <div className="mt-8 flex items-end gap-2">
                  {tier.price !== "Custom" && (
                    <span className="display text-[3rem] font-extrabold leading-none">
                      ${tier.price}
                    </span>
                  )}
                  {tier.price === "Custom" && (
                    <span className="display text-[2.4rem] font-extrabold leading-none">
                      Custom
                    </span>
                  )}
                  {tier.cadence && (
                    <span
                      className={`mono mb-1 text-[11px] uppercase tracking-[0.12em] ${
                        tier.featured ? "text-surface/50" : "text-ink-soft"
                      }`}
                    >
                      {tier.cadence}
                    </span>
                  )}
                </div>

                <ul className="mt-8 flex-1 space-y-3">
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className={`flex gap-3 text-[0.98rem] ${
                        tier.featured ? "text-surface/80" : "text-ink-soft"
                      }`}
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={tier.name === "Orchestra" ? "#contact" : "#newsletter"}
                  className={`group relative mt-10 inline-flex overflow-hidden px-5 py-3.5 text-center ${
                    tier.featured
                      ? "bg-signal text-white"
                      : "bg-ink text-surface"
                  }`}
                >
                  <span className="mono relative z-10 w-full text-[11px] uppercase tracking-[0.16em]">
                    {tier.cta}
                  </span>
                  <span
                    className={`absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100 ${
                      tier.featured ? "bg-white" : "bg-signal"
                    }`}
                  />
                  <span
                    className={`mono absolute inset-0 z-10 flex items-center justify-center text-[11px] uppercase tracking-[0.16em] opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                      tier.featured ? "text-ink" : "text-white"
                    }`}
                  >
                    {tier.cta}
                  </span>
                </a>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
