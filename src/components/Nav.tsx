import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { useState } from 'react'
import { EASE } from './Reveal'
import './nav.css'

const LINKS = [
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Product', href: '#product' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

export function Nav() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40))

  return (
    <motion.header
      className={`nav ${scrolled ? 'nav--scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 2.1, ease: EASE }}
    >
      <a className="nav__brand" href="#top" aria-label="dacoda.ai home">
        <span className="nav__dot" />
        dacoda<span className="nav__tld">.ai</span>
      </a>
      <nav className="nav__links" aria-label="Primary">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="nav__link">
            <span data-text={l.label}>{l.label}</span>
          </a>
        ))}
      </nav>
      <a href="#newsletter" className="nav__cta">
        Get access
      </a>
    </motion.header>
  )
}
