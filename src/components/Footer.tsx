import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Reveal } from './Reveal'
import './footer.css'

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const wordY = useTransform(scrollYProgress, [0, 1], ['38%', '0%'])

  return (
    <footer className="footer" ref={ref}>
      <div className="footer__top">
        <Reveal className="footer__col">
          <p className="footer__brand">
            dacoda<span>.ai</span>
          </p>
          <p className="footer__tag">The AI reasoning layer. Every signal, no noise.</p>
        </Reveal>
        <Reveal delay={0.08} className="footer__col">
          <p className="footer__head">Site</p>
          <a href="#manifesto">Manifesto</a>
          <a href="#product">Product</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </Reveal>
        <Reveal delay={0.16} className="footer__col">
          <p className="footer__head">Elsewhere</p>
          <a href="#top">X / Twitter</a>
          <a href="#top">LinkedIn</a>
          <a href="#top">GitHub</a>
        </Reveal>
        <Reveal delay={0.24} className="footer__col">
          <p className="footer__head">Legal</p>
          <a href="#top">Privacy</a>
          <a href="#top">Terms</a>
          <a href="#top">Security</a>
        </Reveal>
      </div>

      <div className="footer__word-clip" aria-hidden>
        <motion.p className="footer__word" style={{ y: wordY }}>
          dacoda
        </motion.p>
      </div>

      <div className="footer__bottom">
        <span>&copy; 2026 dacoda.ai — all signal reserved</span>
        <a href="#top" className="footer__up">
          Back to top &uarr;
        </a>
      </div>
    </footer>
  )
}
