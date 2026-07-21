import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { EASE, MaskedLines, Reveal } from './Reveal'
import './signup.css'

type Status = 'idle' | 'sending' | 'done'

/** Newsletter signup — big editorial input, inline success state. */
export function Newsletter() {
  const [status, setStatus] = useState<Status>('idle')
  const [email, setEmail] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (status !== 'idle' || !email) return
    setStatus('sending')
    // Simulated async subscribe — swap for a real endpoint when available.
    window.setTimeout(() => setStatus('done'), 900)
  }

  return (
    <section id="newsletter" className="section newsletter">
      <div className="newsletter__grid">
        <div>
          <Reveal>
            <p className="kicker">
              The dispatch <em>/ monthly, at most</em>
            </p>
          </Reveal>

      <h2 className="newsletter__title">
        <MaskedLines
          lines={[<>Get the signal</>, <>before the noise<span className="newsletter__dot">.</span></>]}
        />
      </h2>

      <Reveal delay={0.15}>
        <p className="newsletter__sub">
          One dispatch a month: what we shipped, what we killed, and one
          idea about reasoning worth stealing. No growth hacks. Unsubscribe anytime.
        </p>
      </Reveal>

      <Reveal delay={0.25}>
        <AnimatePresence mode="wait">
          {status === 'done' ? (
            <motion.p
              key="done"
              className="newsletter__done"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <span aria-hidden>&#x2713;</span> You&rsquo;re on the list, {email.split('@')[0]}.
              First dispatch lands soon.
            </motion.p>
          ) : (
            <motion.form
              key="form"
              className="newsletter__form"
              onSubmit={submit}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <input
                type="email"
                required
                placeholder="you@company.com"
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === 'sending'}
              />
              <button type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Signing\u2026' : 'Subscribe'}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </Reveal>
        </div>

        <Reveal delay={0.2} className="newsletter__aside">
          <dl className="newsletter__index">
            <div>
              <dt>Cadence</dt>
              <dd>Monthly, at most</dd>
            </div>
            <div>
              <dt>Reading time</dt>
              <dd>&asymp; 4 minutes</dd>
            </div>
            <div>
              <dt>Readers</dt>
              <dd>12,408 operators</dd>
            </div>
            <div>
              <dt>Last dispatch</dt>
              <dd>&ldquo;Confidence is a UI problem&rdquo;</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
