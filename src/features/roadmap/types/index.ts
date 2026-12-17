export type Course = {
  id: string;
  title: string;
  /** Course length in minutes, as listed on Claude Academy. */
  minutes: number;
  /** Lesson and quiz count, e.g. "12 LESSONS + QUIZ". */
  lessons: string;
  description: string;
  url: string;
  note?: string;
  /** Language the course code is taught in. */
  language?: string;
  isNew?: boolean;
  isKey?: boolean;
};

export type Phase = {
  number: string;
  title: string;
  pace: string;
  goal: string;
  build: string;
  courses: Course[];
};

export type Callout = {
  label: string;
  text: string;
};

export type ExtraCourse = {
  title: string;
  meta: string;
  description: string;
  url: string;
};

export type Reading = {
  title: string;
  meta: string;
  url: string;
};

/** Completed course ids. */
export type ProgressMap = Record<string, boolean>;
