import { PHASES } from "../data/roadmapData";
import { useProgressStore } from "../stores/useProgressStore";
import { formatDuration, overallProgress, padNumber, phaseDoneCount, phaseMinutes, progressStatus } from "../utils/progress";

/** Facade for the roadmap page: phases with view-ready numbers, plus progress actions. */
export function useRoadmap() {
  const completed = useProgressStore((state) => state.completed);
  const toggle = useProgressStore((state) => state.toggle);
  const reset = useProgressStore((state) => state.reset);

  let courseIndex = 0;
  const phases = PHASES.map((phase) => {
    const doneCount = phaseDoneCount(phase, completed);
    return {
      ...phase,
      id: `phase-${phase.number}`,
      doneCount,
      total: phase.courses.length,
      percent: Math.round((doneCount / phase.courses.length) * 100),
      durationLabel: formatDuration(phaseMinutes(phase)),
      courses: phase.courses.map((course) => {
        courseIndex += 1;
        return {
          ...course,
          number: padNumber(courseIndex),
          durationLabel: formatDuration(course.minutes).toUpperCase(),
          isDone: Boolean(completed[course.id]),
        };
      }),
    };
  });

  const overall = overallProgress(PHASES, completed);

  return {
    phases,
    ...overall,
    status: progressStatus(overall.done, overall.total),
    toggle,
    reset,
  };
}

export type RoadmapPhase = ReturnType<typeof useRoadmap>["phases"][number];
export type RoadmapCourse = RoadmapPhase["courses"][number];
