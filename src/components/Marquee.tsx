"use client";

const phrases = [
  "Review without residue",
  "Decide with a coda",
  "Ship the narrative",
  "Instrument, not chatbot",
  "Precision over prompt theater",
  "Every workflow ends clean",
];

export function Marquee() {
  const items = [...phrases, ...phrases];

  return (
    <section aria-label="Editorial marquee" className="marquee relative z-10">
      <div className="marquee__track">
        {items.map((phrase, i) => (
          <span key={`${phrase}-${i}`} className="inline-flex items-center gap-12">
            <span className="display text-[clamp(1.4rem,3vw,2.2rem)] font-semibold text-ink">
              {phrase}
            </span>
            <span className="inline-block h-2 w-2 rotate-45 bg-signal" aria-hidden />
          </span>
        ))}
      </div>
    </section>
  );
}
