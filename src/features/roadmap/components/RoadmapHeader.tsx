type RoadmapHeaderProps = {
  done: number;
  total: number;
  percent: number;
  status: string;
  onReset: () => void;
};

export function RoadmapHeader({ done, total, percent, status, onReset }: RoadmapHeaderProps) {
  return (
    <header className="hero">
      <div className="hero__copy">
        <div className="hero__eyebrow">CLAUDE ACADEMY · DEVELOPER PATH · DEC 2026</div>
        <h1 className="hero__title">From zero to building with AI</h1>
        <p className="hero__subtitle">
          A researched, course-by-course path for a developer new to AI development. Built from Claude Academy’s
          current catalog and its own “Build with Claude” collection. All courses are free.
        </p>
      </div>

      <section className="progress card" aria-label="Your progress">
        <div className="progress__top">
          <span className="eyebrow eyebrow--muted">YOUR PROGRESS</span>
          <button type="button" className="progress__reset" onClick={onReset}>
            Reset
          </button>
        </div>
        <div className="progress__count">
          <span className="progress__number">{done}</span>
          <span className="progress__of">/ {total} courses</span>
        </div>
        <div
          className="bar"
          role="progressbar"
          aria-label="Courses completed"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
        >
          <div className="bar__fill" style={{ width: `${percent}%` }} />
        </div>
        <div className="progress__status">
          <span>{status}</span>
          <span>{percent}%</span>
        </div>
        <div className="progress__hint">Tick courses below. Progress saves in this browser.</div>
      </section>
    </header>
  );
}
