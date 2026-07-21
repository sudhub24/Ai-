import { MaskedLines, Reveal } from './Reveal'
import './pricing.css'

const TIERS = [
  {
    n: '01',
    name: 'Signal',
    price: '$0',
    per: '/ forever',
    tag: 'For the curious',
    features: ['1 workspace, 3 seats', '10k reasoning tokens / mo', 'Traceline on every answer', 'Community support'],
    cta: 'Start free',
    featured: false,
  },
  {
    n: '02',
    name: 'Studio',
    price: '$79',
    per: '/ seat / mo',
    tag: 'For teams that ship',
    features: [
      'Unlimited workspaces',
      'Unmetered reasoning',
      'Counterfactuals & Defense Mode',
      'SSO + audit log export',
      'Priority human support',
    ],
    cta: 'Request access',
    featured: true,
  },
  {
    n: '03',
    name: 'Atelier',
    price: 'Custom',
    per: '/ annual',
    tag: 'For institutions',
    features: ['Private model deployment', 'On-prem or VPC', 'Custom evaluators & SLAs', 'Dedicated reasoning engineer'],
    cta: 'Talk to us',
    featured: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="section pricing">
      <Reveal>
        <p className="kicker">
          The terms <em>/ three tiers</em>
        </p>
      </Reveal>

      <h2 className="pricing__title">
        <MaskedLines lines={[<>Pay for clarity,</>, <>nothing else<span className="pricing__dot">.</span></>]} />
      </h2>

      <div className="pricing__grid">
        {TIERS.map((t, i) => (
          <Reveal key={t.n} delay={i * 0.1} y={44} className="tier-cell">
            <article className={`tier ${t.featured ? 'tier--featured' : ''}`}>
              {t.featured && <span className="tier__flag">Most chosen</span>}
              <div className="tier__head">
                <span className="tier__num">{t.n}</span>
                <span className="tier__tag">{t.tag}</span>
              </div>
              <h3 className="tier__name">{t.name}</h3>
              <p className="tier__price">
                {t.price} <span>{t.per}</span>
              </p>
              <ul className="tier__list">
                {t.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a href="#contact" className={`tier__cta ${t.featured ? 'tier__cta--fill' : ''}`}>
                {t.cta}
              </a>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <p className="pricing__note">
          All tiers include the full reasoning engine. We never charge for transparency.
        </p>
      </Reveal>
    </section>
  )
}
