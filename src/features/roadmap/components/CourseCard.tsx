import { CheckIcon, ExternalArrowIcon } from "@/components/icons";

import type { RoadmapCourse } from "../hooks/useRoadmap";

type CourseCardProps = {
  course: RoadmapCourse;
  onToggle: (courseId: string) => void;
};

export function CourseCard({ course, onToggle }: CourseCardProps) {
  return (
    <article className={`course card${course.isDone ? " course--done" : ""}`}>
      <button
        type="button"
        className="check"
        aria-pressed={course.isDone}
        aria-label={`${course.isDone ? "Mark as not done" : "Mark as done"}: ${course.title}`}
        onClick={() => onToggle(course.id)}
      >
        {course.isDone ? <CheckIcon /> : null}
      </button>

      <div className="course__body">
        <div className="course__meta">
          <span className="course__meta-text">
            COURSE {course.number} · {course.durationLabel} · {course.lessons}
          </span>
          {course.language ? <span className="pill pill--lang">{course.language}</span> : null}
          {course.isNew ? <span className="pill pill--new">NEW</span> : null}
          {course.isKey ? <span className="pill pill--key">MOST IMPORTANT</span> : null}
        </div>
        <h3 className="course__title">{course.title}</h3>
        <p className="course__desc">{course.description}</p>
        {course.note ? <p className="course__note">{course.note}</p> : null}
        <a className="course__link" href={course.url} target="_blank" rel="noopener noreferrer">
          Open course
          <ExternalArrowIcon />
        </a>
      </div>
    </article>
  );
}
