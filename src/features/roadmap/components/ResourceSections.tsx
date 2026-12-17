import { ExternalArrowIcon } from "@/components/icons";

import { ACADEMY_COURSES_URL, EXTRAS, READINGS, SKIPPABLE } from "../data/roadmapData";

export function ExtrasSection() {
  return (
    <section className="section" aria-labelledby="extras-title">
      <div className="eyebrow">OPTIONAL COURSES</div>
      <h2 id="extras-title" className="section__title">
        Extras, when they fit
      </h2>
      <div className="extras">
        {EXTRAS.map((extra) => (
          <a key={extra.title} className="extra card" href={extra.url} target="_blank" rel="noopener noreferrer">
            <span className="extra__meta">{extra.meta}</span>
            <span className="extra__title">{extra.title}</span>
            <span className="extra__desc">{extra.description}</span>
            <span className="extra__open">Open ↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function ReadingsSection() {
  return (
    <section className="section" aria-labelledby="reads-title">
      <div className="eyebrow">SHORT READS &amp; TUTORIALS</div>
      <h2 id="reads-title" className="section__title section__title--tight">
        Read these alongside
      </h2>
      <p className="section__lead">Official guides that Claude Academy links from its “Build with Claude” collection.</p>
      <div className="readings">
        {READINGS.map((reading) => (
          <a key={reading.url} className="reading" href={reading.url} target="_blank" rel="noopener noreferrer">
            <span className="reading__title">{reading.title}</span>
            <span className="reading__meta">{reading.meta}</span>
            <span className="reading__arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function SkipSection() {
  return (
    <section className="section" aria-labelledby="skip-title">
      <div className="eyebrow eyebrow--muted">SAFE TO SKIP</div>
      <h2 id="skip-title" className="section__title section__title--tight">
        Aimed at other roles
      </h2>
      <p className="section__lead">These cover the same ideas for other audiences, or tools you don't need for this path.</p>
      <ul className="chips">
        {SKIPPABLE.map((name) => (
          <li key={name} className="chip">
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PageFooter() {
  return (
    <>
      <footer className="footer">
        <p className="footer__quote">
          Don't just watch. Build the small project at the end of each phase before you move on.
        </p>
        <a className="footer__cta" href={ACADEMY_COURSES_URL} target="_blank" rel="noopener noreferrer">
          Open Claude Academy
          <ExternalArrowIcon />
        </a>
      </footer>
      <p className="footer__note">
        Researched December 2026 from academy.claude.com and the official docs linked on each card. Course times and
        lesson counts come from Claude Academy; the weekly pace is a suggestion.
      </p>
    </>
  );
}
