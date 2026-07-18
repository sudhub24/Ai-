export function Marquee() {
  const items = [
    "Compose intent",
    "Rank decisions",
    "Draft the spec",
    "Ship the coda",
    "Reduce drift",
    "Keep the plot",
  ];

  return (
    <section className="marquee" aria-label="Editorial statements">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__group" key={copy} aria-hidden={copy === 1}>
            {items.map((item) => (
              <span key={`${copy}-${item}`}>
                {item}
                <i aria-hidden>●</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
