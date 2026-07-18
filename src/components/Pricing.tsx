import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

const tiers = [
  {
    name: "Studio",
    price: "$29",
    period: "/seat mo",
    blurb: "For founders composing alone or in a tight pair.",
    features: [
      "Unlimited intent sessions",
      "Decision lattice",
      "Spec composer",
      "7-day memory",
    ],
    cta: "Start Studio",
    featured: false,
  },
  {
    name: "Ensemble",
    price: "$79",
    period: "/seat mo",
    blurb: "For product squads that need shared memory and cadence.",
    features: [
      "Everything in Studio",
      "Shared decision history",
      "Ship cadence plans",
      "Priority models",
      "SSO ready",
    ],
    cta: "Start Ensemble",
    featured: true,
  },
  {
    name: "Orchestra",
    price: "Custom",
    period: "",
    blurb: "For enterprises with compliance, audit trails, and private scores.",
    features: [
      "Dedicated tenancy",
      "Audit-grade trails",
      "Custom eval harness",
      "Solutions partnership",
    ],
    cta: "Talk to us",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">Pricing</p>
            <h2>Pick the room your team plays in.</h2>
            <p>
              Transparent tiers. No seat theater. Upgrade when the score gets
              louder.
            </p>
          </div>
        </Reveal>

        <div className="pricing__grid">
          {tiers.map((tier, index) => (
            <Reveal key={tier.name} delay={index * 0.08}>
              <motion.article
                className={`pricing__tier${tier.featured ? " pricing__tier--featured" : ""}`}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <header>
                  <p className="eyebrow">{tier.name}</p>
                  <h3>
                    {tier.price}
                    {tier.period ? <span>{tier.period}</span> : null}
                  </h3>
                  <p>{tier.blurb}</p>
                </header>
                <ul>
                  {tier.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a
                  className={`btn ${tier.featured ? "btn--signal" : "btn--ghost"}`}
                  href={tier.name === "Orchestra" ? "#contact" : "#newsletter"}
                >
                  {tier.cta}
                  <span className="btn__arrow" aria-hidden>
                    →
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
