import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, type MouseEvent } from "react";
import { MaskedLines } from "./MaskedLines";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [10, -10]), {
    stiffness: 120,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 120,
    damping: 18,
  });
  const glareX = useSpring(useTransform(rawX, [-0.5, 0.5], [20, 80]), {
    stiffness: 100,
    damping: 20,
  });
  const glareY = useSpring(useTransform(rawY, [-0.5, 0.5], [15, 75]), {
    stiffness: 100,
    damping: 20,
  });
  const glare = useMotionTemplate`radial-gradient(520px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.28), transparent 55%)`;

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((event.clientX - rect.left) / rect.width - 0.5);
    rawY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section className="hero" id="top" ref={sectionRef}>
      <div className="hero__atmosphere" aria-hidden>
        <div className="hero__beam" />
        <div className="hero__grid" />
      </div>

      <div className="hero__content container">
        <MaskedLines
          as="h1"
          className="hero__brand"
          delay={0.15}
          lines={[
            <>
              dacoda<span className="hero__brand-dot">.ai</span>
            </>,
          ]}
        />

        <MaskedLines
          as="p"
          className="hero__headline"
          delay={0.42}
          lines={["The AI that finishes", "the thought."]}
        />

        <motion.p
          className="hero__lede"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.95 }}
        >
          Turn scattered intent into decisions, specs, and shippable software —
          a coda for every half-built idea.
        </motion.p>

        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 1.15 }}
        >
          <a className="btn btn--signal" href="#newsletter">
            Compose with dacoda
            <span className="btn__arrow" aria-hidden>
              →
            </span>
          </a>
          <a className="btn btn--ghost" href="#manifesto">
            Read the manifesto
          </a>
        </motion.div>
      </div>

      <motion.div
        className="hero__stage"
        ref={stageRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
      >
        <motion.div className="hero__photo" style={{ y: photoY, scale: photoScale }}>
          <img
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=2000&q=80"
            alt="Abstract circuitry and light forming a precise signal field"
          />
          <div className="hero__spotlight" aria-hidden />
        </motion.div>

        <div className="hero__product">
          <motion.div
            className="hero__product-tilt"
            style={{
              rotateX,
              rotateY,
              transformPerspective: 1200,
            }}
          >
            <motion.div className="hero__glare" style={{ background: glare }} />
            <div className="hero__window">
              <div className="hero__window-bar">
                <span />
                <span />
                <span />
                <p>dacoda · session 08</p>
              </div>
              <div className="hero__window-body">
                <p className="hero__prompt">
                  <span>intent</span>
                  Launch a billing rewrite without breaking enterprise
                  contracts.
                </p>
                <div className="hero__score">
                  <div>
                    <small>01</small>
                    <strong>Decision tree</strong>
                    <em>3 paths ranked by risk</em>
                  </div>
                  <div>
                    <small>02</small>
                    <strong>Spec draft</strong>
                    <em>12 acceptance criteria</em>
                  </div>
                  <div>
                    <small>03</small>
                    <strong>Ship plan</strong>
                    <em>phased rollout · 9 days</em>
                  </div>
                </div>
                <div className="hero__meter">
                  <span>coherence</span>
                  <i />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
