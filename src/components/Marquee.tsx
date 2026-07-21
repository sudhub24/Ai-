import { motion } from 'framer-motion'
import './marquee.css'

const PHRASES = [
  'reasoning you can audit',
  'signal over noise',
  'decisions, defended',
  'the model shows its work',
]

export function Marquee() {
  const row = (
    <>
      {PHRASES.map((p, i) => (
        <span className="marquee__item" key={i}>
          <i className="marquee__sep" aria-hidden />
          {p}
        </span>
      ))}
    </>
  )

  return (
    <div className="marquee" aria-hidden>
      <motion.div
        className="marquee__track"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 46, repeat: Infinity, ease: 'linear' }}
      >
        <div className="marquee__row">{row}</div>
        <div className="marquee__row">{row}</div>
      </motion.div>
    </div>
  )
}
