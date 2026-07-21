import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { EASE, MaskedLines, Reveal } from './Reveal'
import './contact.css'

type Status = 'idle' | 'sending' | 'done'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [name, setName] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (status !== 'idle') return
    setStatus('sending')
    // Simulated async send — swap for a real endpoint when available.
    window.setTimeout(() => setStatus('done'), 1000)
  }

  return (
    <section id="contact" className="section contact">
      <div className="contact__grid">
        <div className="contact__intro">
          <Reveal>
            <p className="kicker">
              The line <em>/ humans answer</em>
            </p>
          </Reveal>
          <h2 className="contact__title">
            <MaskedLines lines={[<>Tell us what</>, <>you&rsquo;re deciding<span className="contact__dot">.</span></>]} />
          </h2>
          <Reveal delay={0.18}>
            <p className="contact__sub">
              Deployments, pilots, press, or a hard question about how the
              reasoning engine works — write to us. A person replies within
              one business day.
            </p>
          </Reveal>
          <Reveal delay={0.28}>
            <a className="contact__mail" href="mailto:hello@dacoda.ai">
              hello@dacoda.ai
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.15} y={44} className="contact__form-cell">
          <AnimatePresence mode="wait">
            {status === 'done' ? (
              <motion.div
                key="done"
                className="contact__done"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <span className="contact__done-mark" aria-hidden>
                  &#x2713;
                </span>
                <p>
                  Received{name ? `, ${name.split(' ')[0]}` : ''}. We read
                  everything — expect a reply within one business day.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="contact__form"
                onSubmit={submit}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <label className="field">
                  <span className="field__label">Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Ada Lovelace"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={status === 'sending'}
                  />
                </label>
                <label className="field">
                  <span className="field__label">Work email</span>
                  <input type="email" required placeholder="ada@company.com" disabled={status === 'sending'} />
                </label>
                <label className="field">
                  <span className="field__label">Message</span>
                  <textarea
                    required
                    rows={4}
                    placeholder="We're trying to decide whether to…"
                    disabled={status === 'sending'}
                  />
                </label>
                <button type="submit" className="contact__submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending\u2026' : 'Send it'}
                  <span aria-hidden>&rarr;</span>
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
