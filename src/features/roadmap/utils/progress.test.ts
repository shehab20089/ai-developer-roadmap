import { describe, expect, it } from "vitest";

import { PHASES } from "../data/roadmapData";
import { formatDuration, overallProgress, padNumber, phaseDoneCount, progressStatus } from "./progress";

describe("formatDuration", () => {
  it("formats minutes, hours and both", () => {
    expect(formatDuration(45)).toBe("45 min");
    expect(formatDuration(540)).toBe("9 hr");
    expect(formatDuration(90)).toBe("1 hr 30 min");
  });
});

describe("padNumber", () => {
  it("pads single digits", () => {
    expect(padNumber(3)).toBe("03");
    expect(padNumber(12)).toBe("12");
  });
});

describe("progress", () => {
  it("counts the whole path", () => {
    const result = overallProgress(PHASES, {});
    expect(result.total).toBe(13);
    expect(result.done).toBe(0);
    expect(result.percent).toBe(0);
    expect(result.totalHoursLabel).toBe("~29 hrs");
  });

  it("counts completed courses per phase and overall", () => {
    const progress = { cc101: true, ccia: true, api: true, unknown: true };
    expect(phaseDoneCount(PHASES[0], progress)).toBe(2);
    expect(overallProgress(PHASES, progress)).toMatchObject({ done: 3, percent: 23 });
  });

  it("describes the status", () => {
    expect(progressStatus(0, 13)).toBe("Not started yet");
    expect(progressStatus(4, 13)).toBe("Keep going");
    expect(progressStatus(13, 13)).toBe("Path complete. Nice work.");
  });

  it("uses unique course ids", () => {
    const ids = PHASES.flatMap((phase) => phase.courses.map((course) => course.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
});
