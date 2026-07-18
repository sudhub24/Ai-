import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./Reveal";

const features = [
  {
    title: "Intent Capture",
    copy: "Drop threads, docs, and rough notes. dacoda extracts the true ask underneath the noise.",
  },
  {
    title: "Decision Lattice",
    copy: "Generate ranked options with constraints, risks, and recommended defaults for your stack.",
  },
  {
    title: "Spec Composer",
    copy: "Produce crisp PRDs and acceptance criteria written like editorial — short, sharp, shippable.",
  },
  {
    title: "Ship Cadence",
    copy: "Turn the coda into a phased plan with owners, milestones, and rollback notes baked in.",
  },
];

export function Features() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const ySlow = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const yFast = useTransform(scrollYProgress, [0, 1], ["-6%", "10%"]);

  return (
    <section className="features" id="features" ref={ref}>
      <div className="container features__grid">
        <div className="features__copy">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Product craft</p>
              <h2>Software that behaves like an editor-in-chief.</h2>
              <p>
                Not another chat pane. A precision instrument for compressing
                intent into outcomes.
              </p>
            </div>
          </Reveal>

          <ul className="features__list">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.05}>
                <li>
                  <motion.div
                    className="features__item"
                    whileHover={{ x: 8 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{feature.title}</h3>
                      <p>{feature.copy}</p>
                    </div>
                  </motion.div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="features__gallery" aria-hidden>
          <motion.figure className="features__frame features__frame--a" style={{ y: ySlow }}>
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
              alt=""
            />
            <div className="features__spot" />
          </motion.figure>
          <motion.figure className="features__frame features__frame--b" style={{ y: yFast }}>
            <img
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80"
              alt=""
            />
            <div className="features__spot features__spot--warm" />
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
