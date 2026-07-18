import { Reveal } from "./Reveal";

const chapters = [
  {
    number: "01",
    title: "Start from the unfinished sentence.",
    body: "Most tools ask for prompts. dacoda listens for the half-thought — the meeting note, the Slack thread, the sketch that almost became a plan — and completes the arc.",
  },
  {
    number: "02",
    title: "Make the tradeoffs visible.",
    body: "Every product choice has a cost. We surface ranked paths with risk, effort, and blast radius so teams stop debating ghosts and start deciding.",
  },
  {
    number: "03",
    title: "Write the coda, not the noise.",
    body: "Specs, acceptance criteria, and rollout plans should feel inevitable. dacoda compresses chaos into a final movement your team can ship.",
  },
  {
    number: "04",
    title: "Keep memory as craft.",
    body: "Context is not a dump. It is composition. Your prior decisions become the score the model plays against — precise, attributed, reusable.",
  },
];

export function Manifesto() {
  return (
    <section className="manifesto" id="manifesto">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">Numbered manifesto</p>
            <h2>Four chapters on finishing work.</h2>
            <p>
              An editorial stance for builders who are tired of infinite drafts
              and want a clean last note.
            </p>
          </div>
        </Reveal>

        <ol className="manifesto__list">
          {chapters.map((chapter, index) => (
            <Reveal key={chapter.number} delay={index * 0.06}>
              <li className="manifesto__chapter">
                <span className="manifesto__num">{chapter.number}</span>
                <div className="manifesto__copy">
                  <h3>{chapter.title}</h3>
                  <p>{chapter.body}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
