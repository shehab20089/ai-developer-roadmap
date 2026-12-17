import { CodeIcon } from "@/components/icons";

import type { RoadmapPhase } from "../hooks/useRoadmap";
import { CourseCard } from "./CourseCard";

type PhaseSectionProps = {
  phase: RoadmapPhase;
  onToggle: (courseId: string) => void;
};

export function PhaseSection({ phase, onToggle }: PhaseSectionProps) {
  return (
    <section id={phase.id} className="phase" aria-labelledby={`${phase.id}-title`}>
      <div className="phase__aside">
        <div className="phase__numeral" aria-hidden="true">
          {phase.number}
        </div>
        <div className="eyebrow phase__label">
          PHASE {phase.number} · {phase.pace}
        </div>
        <h2 id={`${phase.id}-title`} className="phase__title">
          {phase.title}
        </h2>
        <p className="phase__goal">{phase.goal}</p>
        <div className="phase__summary">
          {phase.durationLabel} of courses · {phase.doneCount} of {phase.total} done
        </div>
      </div>

      <div className="phase__list">
        {phase.courses.map((course) => (
          <CourseCard key={course.id} course={course} onToggle={onToggle} />
        ))}

        <div className="build">
          <div className="build__icon">
            <CodeIcon />
          </div>
          <div className="build__body">
            <div className="eyebrow">BUILD IT</div>
            <p className="build__text">{phase.build}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
