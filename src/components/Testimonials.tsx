import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { EASE, Reveal } from './Reveal'
import './testimonials.css'

const QUOTES = [
  {
    quote:
      'We killed eleven dashboards the month we deployed dacoda. Our Monday metrics meeting is now nine minutes long, and nobody argues about whose numbers are right anymore.',
    name: 'Mara Okonkwo',
    role: 'VP Data, Ferrous Systems',
  },
  {
    quote:
      'The first time I clicked into a Traceline and saw the model cite the exact contract clause behind its forecast, I understood this was a different category of tool.',
    name: 'Jules Arnaud',
    role: 'CFO, Meridian Freight',
  },
  {
    quote:
      'dacoda is the only AI vendor that survived our audit committee. Defense Mode turned a two-week compliance review into an afternoon.',
    name: 'Priya Raghunathan',
    role: 'Chief Risk Officer, Alden Bank',
  },
]

export function Testimonials() {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % QUOTES.length), 7000)
    return () => clearInterval(t)
  }, [])

  const q = QUOTES[idx]

  return (
    <section className="section testimonials">
      <Reveal>
        <p className="kicker">
          The record <em>/ spoken for</em>
        </p>
      </Reveal>

      <div className="testimonials__stage">
        <span className="testimonials__mark" aria-hidden>
          &ldquo;
        </span>
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={idx}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <p className="testimonials__quote">{q.quote}</p>
            <footer className="testimonials__attr">
              <cite>{q.name}</cite>
              <span>{q.role}</span>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="testimonials__nav" role="tablist" aria-label="Testimonials">
        {QUOTES.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === idx}
            aria-label={`Testimonial ${i + 1}`}
            className={`testimonials__dot ${i === idx ? 'is-active' : ''}`}
            onClick={() => setIdx(i)}
          />
        ))}
      </div>
    </section>
  )
}
