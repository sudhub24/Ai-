import { Reveal } from "./Reveal";

const quotes = [
  {
    quote:
      "dacoda turned three weeks of circular planning into a two-page coda we actually shipped. It feels less like chat and more like a ruthless editor.",
    name: "Maya Chen",
    role: "Head of Product, Northline",
  },
  {
    quote:
      "The decision lattice is the first AI output my eng leads trust. Risks are named. Defaults are defended. We stopped arguing from vibes.",
    name: "Jonas Berg",
    role: "CTO, Fieldwire Labs",
  },
  {
    quote:
      "I paste messy notes after customer calls and get a spec that sounds like me on my best day — just finished.",
    name: "Aisha Rahman",
    role: "Founder, Loom & Lattice",
  },
];

export function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">Field notes</p>
            <h2>Teams that stopped drafting forever.</h2>
            <p>Proof from builders who wanted a last note, not another tab.</p>
          </div>
        </Reveal>

        <div className="testimonials__rail">
          {quotes.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.07}>
              <figure className="testimonials__quote">
                <blockquote>“{item.quote}”</blockquote>
                <figcaption>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
