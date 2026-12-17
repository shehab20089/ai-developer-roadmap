import { CALLOUTS } from "../data/roadmapData";
import type { RoadmapPhase } from "../hooks/useRoadmap";

type RoadmapOverviewProps = {
  phases: RoadmapPhase[];
  total: number;
  totalHoursLabel: string;
};

export function RoadmapOverview({ phases, total, totalHoursLabel }: RoadmapOverviewProps) {
  const stats = [
    { value: String(phases.length), label: "phases" },
    { value: String(total), label: "core courses" },
    { value: totalHoursLabel, label: "of course time, per Claude Academy" },
    { value: "~7 weeks", label: "at about 4 hours a week, plus building" },
  ];

  return (
    <>
      <div className="stats">
        {stats.map((stat) => (
          <div key={stat.label} className="stat">
            <div className="stat__value">{stat.value}</div>
            <div className="stat__label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="callouts">
        {CALLOUTS.map((callout) => (
          <div key={callout.label} className="callout card">
            <div className="eyebrow">{callout.label}</div>
            <p className="callout__text">{callout.text}</p>
          </div>
        ))}
      </div>

      <nav aria-label="Phases" className="phase-nav">
        {phases.map((phase) => (
          <a key={phase.id} href={`#${phase.id}`} className="phase-nav__item card">
            <span className="eyebrow">PHASE {phase.number}</span>
            <span className="phase-nav__title">{phase.title}</span>
            <span className="phase-nav__meter">
              <span className="phase-nav__track">
                <span className="phase-nav__fill" style={{ width: `${phase.percent}%` }} />
              </span>
              <span className="phase-nav__count">
                {phase.doneCount}/{phase.total}
              </span>
            </span>
          </a>
        ))}
      </nav>
    </>
  );
}
