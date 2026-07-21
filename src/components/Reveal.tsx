import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

const EASE = [0.16, 1, 0.3, 1] as const

/** Fade-and-rise scroll reveal used across sections. */
export function Reveal({
  children,
  delay = 0,
  y = 36,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

/** Line-by-line masked text reveal — each line rises out of an overflow-hidden clip. */
export function MaskedLines({
  lines,
  delay = 0,
  stagger = 0.11,
  as: Tag = 'span',
  animateOnLoad = false,
}: {
  lines: ReactNode[]
  delay?: number
  stagger?: number
  as?: 'span' | 'h1' | 'h2' | 'p'
  animateOnLoad?: boolean
}) {
  const viewProps = animateOnLoad
    ? { animate: 'visible' as const }
    : { whileInView: 'visible' as const, viewport: { once: true, margin: '-10% 0px' } }
  return (
    <Tag style={{ display: 'block' }}>
      <motion.span initial="hidden" {...viewProps} style={{ display: 'block' }}>
        {lines.map((line, i) => (
          <span
            key={i}
            style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.08em', marginBottom: '-0.08em' }}
          >
            <motion.span
              style={{ display: 'block', willChange: 'transform' }}
              variants={{
                hidden: { y: '115%', rotate: 2.5 },
                visible: {
                  y: '0%',
                  rotate: 0,
                  transition: { duration: 1.1, delay: delay + i * stagger, ease: EASE },
                },
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

export { EASE }
