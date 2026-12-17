import type { Phase, ProgressMap } from "../types";

/** "1 hr 30 min", "45 min", "9 hr". */
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} min`;
  return rest === 0 ? `${hours} hr` : `${hours} hr ${rest} min`;
}

export function padNumber(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}

export function phaseMinutes(phase: Phase): number {
  return phase.courses.reduce((sum, course) => sum + course.minutes, 0);
}

export function phaseDoneCount(phase: Phase, progress: ProgressMap): number {
  return phase.courses.filter((course) => progress[course.id]).length;
}

export function overallProgress(phases: Phase[], progress: ProgressMap) {
  const courses = phases.flatMap((phase) => phase.courses);
  const total = courses.length;
  const done = courses.filter((course) => progress[course.id]).length;
  const totalMinutes = courses.reduce((sum, course) => sum + course.minutes, 0);
  return {
    total,
    done,
    percent: total === 0 ? 0 : Math.round((done / total) * 100),
    totalHoursLabel: `~${Math.round(totalMinutes / 60)} hrs`,
  };
}

export function progressStatus(done: number, total: number): string {
  if (done === 0) return "Not started yet";
  if (done === total) return "Path complete. Nice work.";
  return "Keep going";
}
