import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useRef } from 'react'
import { EASE, MaskedLines } from './Reveal'
import orb from '../assets/orb.png'
import './hero.css'

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  // mouse-driven 3D tilt for the orb
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 60, damping: 16 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-11, 11]), { stiffness: 60, damping: 16 })
  const glareX = useTransform(mx, [-0.5, 0.5], ['30%', '70%'])
  const glareY = useTransform(my, [-0.5, 0.5], ['30%', '70%'])

  // scroll parallax — headline drifts up slower than the page, orb sinks
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const headlineY = useTransform(scrollYProgress, [0, 1], ['0%', '32%'])
  const orbY = useTransform(scrollYProgress, [0, 1], ['0%', '-24%'])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  const onMouseMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <section id="top" className="hero" ref={ref} onMouseMove={onMouseMove}>
      {/* on-load curtain wipe */}
      <motion.div
        className="hero__curtain"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
        aria-hidden
      />

      <motion.div className="hero__inner" style={{ y: headlineY, opacity: fade }}>
        <motion.p
          className="kicker hero__kicker"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.15, ease: EASE }}
        >
          <em>dacoda.ai</em> — the reasoning layer
        </motion.p>

        <h1 className="hero__title">
          <MaskedLines
            animateOnLoad
            delay={1.25}
            stagger={0.14}
            lines={[
              <>Every signal.</>,
              <>
                <span className="hero__accent">No</span> noise
                <span className="hero__period">.</span>
              </>,
            ]}
          />
        </h1>

        <motion.p
          className="hero__sub"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.85, ease: EASE }}
        >
          dacoda compiles your organization's raw, scattered data into
          decisions you can defend — an AI reasoning layer that shows
          its work, line by line.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.0, ease: EASE }}
        >
          <a className="hero__btn hero__btn--fill" href="#newsletter">
            Request early access
          </a>
          <a className="hero__btn" href="#manifesto">
            Read the manifesto
          </a>
        </motion.div>
      </motion.div>

      {/* floating orb — real photography, 3D tilt */}
      <motion.figure
        className="hero__orb-wrap"
        style={{ y: orbY, opacity: fade }}
        initial={{ opacity: 0, scale: 0.86 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, delay: 1.7, ease: EASE }}
      >
        <motion.div
          className="hero__orb"
          style={{ rotateX, rotateY, transformPerspective: 900 }}
        >
          <img src={orb} alt="Glass sphere refracting a single ember light beam" />
          <motion.span
            className="hero__orb-glare"
            style={{ ['--gx' as string]: glareX, ['--gy' as string]: glareY }}
            aria-hidden
          />
        </motion.div>
        <figcaption className="hero__orb-caption">
          fig. 01 — signal, refracted
        </figcaption>
      </motion.figure>

      {/* bottom meta strip */}
      <motion.div
        className="hero__meta"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.4 }}
      >
        <span>EST. 2026</span>
        <span className="hero__meta-scroll">
          scroll
          <motion.span
            className="hero__meta-line"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        <span>51.5072° N / 0.1276° W</span>
      </motion.div>
    </section>
  )
}
