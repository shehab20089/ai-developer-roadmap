import "../components/roadmap.css";

import { PhaseSection } from "../components/PhaseSection";
import { ExtrasSection, PageFooter, ReadingsSection, SkipSection } from "../components/ResourceSections";
import { RoadmapHeader } from "../components/RoadmapHeader";
import { RoadmapOverview } from "../components/RoadmapOverview";
import { useRoadmap } from "../hooks/useRoadmap";

export function RoadmapPage() {
  const { phases, done, total, percent, status, totalHoursLabel, toggle, reset } = useRoadmap();

  return (
    <main className="page">
      <div className="page__inner">
        <RoadmapHeader done={done} total={total} percent={percent} status={status} onReset={reset} />
        <RoadmapOverview phases={phases} total={total} totalHoursLabel={totalHoursLabel} />

        {phases.map((phase) => (
          <PhaseSection key={phase.id} phase={phase} onToggle={toggle} />
        ))}

        <ExtrasSection />
        <ReadingsSection />
        <SkipSection />
        <PageFooter />
      </div>
    </main>
  );
}
