import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { MaskedLines, Reveal } from './Reveal'
import monolith from '../assets/monolith.png'
import './manifesto.css'

const CHAPTERS = [
  {
    n: '01',
    title: 'Noise is a choice.',
    body: 'Your dashboards multiply. Your certainty doesn\u2019t. Every tool your company bought promised clarity and delivered another feed. We believe drowning in data is not a law of nature — it\u2019s a design failure, and we refuse to inherit it.',
  },
  {
    n: '02',
    title: 'Answers must show their work.',
    body: 'A prediction without provenance is a rumor with confidence. dacoda traces every conclusion back through the exact documents, rows, and reasoning steps that produced it — so when the board asks \u201cwhy?\u201d, you have receipts, not vibes.',
  },
  {
    n: '03',
    title: 'Speed is a side effect of trust.',
    body: 'Teams don\u2019t move slowly because they lack information. They move slowly because nobody trusts the information they have. Make reasoning auditable and decisions stop being meetings. They become moments.',
  },
]

export function Manifesto() {
  const figRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: figRef, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])

  return (
    <section id="manifesto" className="section manifesto">
      <Reveal>
        <p className="kicker">
          The manifesto <em>/ three chapters</em>
        </p>
      </Reveal>

      <div className="manifesto__grid">
        <div className="manifesto__chapters">
          {CHAPTERS.map((c, i) => (
            <article className="chapter" key={c.n}>
              <Reveal delay={0.05}>
                <span className="chapter__num">{c.n}</span>
              </Reveal>
              <h2 className="chapter__title">
                <MaskedLines lines={[c.title]} delay={0.1 + i * 0.02} />
              </h2>
              <Reveal delay={0.22} className="chapter__bodycell">
                <p className="chapter__body">{c.body}</p>
              </Reveal>
            </article>
          ))}
        </div>

        <div className="manifesto__figure" ref={figRef}>
          <Reveal y={60}>
            <figure className="manifesto__photo">
              <motion.img
                src={monolith}
                alt="Black monolith with a single ember light edge under a spotlight"
                style={{ y: imgY }}
              />
              <figcaption>fig. 02 — the single source</figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
