import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { MaskedLines, Reveal } from './Reveal'
import wafer from '../assets/wafer.png'
import './features.css'

const FEATURES = [
  {
    n: '01',
    name: 'Traceline',
    desc: 'Every answer ships with a clickable chain of custody — the rows, docs, and reasoning steps behind it.',
  },
  {
    n: '02',
    name: 'Signal Compiler',
    desc: 'Ingests warehouses, wikis, and inboxes; emits one ranked stream of what actually changed and why it matters.',
  },
  {
    n: '03',
    name: 'Counterfactuals',
    desc: 'Ask \u201cwhat if we hadn\u2019t?\u201d — dacoda re-runs the reasoning under different assumptions in seconds.',
  },
  {
    n: '04',
    name: 'Defense Mode',
    desc: 'One keystroke turns any conclusion into a board-ready brief: evidence, confidence, dissenting signals.',
  },
]

export function Features() {
  const photoRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  return (
    <section id="product" className="section features">
      <Reveal>
        <p className="kicker">
          The instrument <em>/ four capabilities</em>
        </p>
      </Reveal>

      <h2 className="features__title">
        <MaskedLines
          lines={[<>Built like a lens,</>, <>not a firehose<span className="features__dot">.</span></>]}
        />
      </h2>

      <div className="features__photo-band" ref={photoRef}>
        <Reveal y={50}>
          <figure className="features__photo">
            <motion.img
              src={wafer}
              alt="Macro photograph of dark silicon with ember-lit gold traces"
              style={{ y: imgY }}
            />
            <figcaption>fig. 03 — where signal is made</figcaption>
          </figure>
        </Reveal>
      </div>

      <div className="features__list" role="list">
        {FEATURES.map((f, i) => (
          <Reveal key={f.n} delay={i * 0.08} className="feature" >
            <motion.article
              role="listitem"
              className="feature__inner"
              whileHover="hover"
              initial="rest"
              animate="rest"
            >
              <span className="feature__num">{f.n}</span>
              <h3 className="feature__name">
                {f.name}
                <motion.span
                  className="feature__arrow"
                  variants={{ rest: { x: 0, opacity: 0.4 }, hover: { x: 8, opacity: 1 } }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  aria-hidden
                >
                  &rarr;
                </motion.span>
              </h3>
              <p className="feature__desc">{f.desc}</p>
              <motion.span
                className="feature__underline"
                variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden
              />
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
