import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { SCHOOL_COURSES } from '../data/kvData';
import type { SchoolCourse } from '../types/kvPortfolio';

const STREAM_FILTERS: ('All' | SchoolCourse['stream'])[] = [
  'All',
  'Science',
  'Mathematics',
  'Lab & Mentoring',
];

export function AcademicsPage() {
  const [filter, setFilter] = useState<'All' | SchoolCourse['stream']>('All');
  const [selected, setSelected] = useState<SchoolCourse | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const visibleCourses =
    filter === 'All'
      ? SCHOOL_COURSES
      : SCHOOL_COURSES.filter((c) => c.stream === filter);

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 md:px-10 md:py-16 animate-page-enter">
      <div className="border-b border-[var(--border-hairline)] pb-6">
        <p className="text-xs font-semibold tracking-[0.08em] text-[var(--brass)] mb-2">
          Academics &amp; Curriculum
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink-primary)] text-balance">
          Subjects, Grades &amp; Practical Labs
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[var(--ink-secondary)]">
          Choose a subject stream below, then select any row to read the full syllabus and expected outcomes.
        </p>
      </div>

      {/* Clean underline filter tabs */}
      <div
        role="tablist"
        aria-label="Filter classes by subject stream"
        className="mt-6 flex flex-wrap items-center gap-6 border-b border-[var(--border-hairline)]"
      >
        {STREAM_FILTERS.map((stream) => {
          const active = filter === stream;
          return (
            <button
              key={stream}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(stream)}
              className={`pb-3 text-sm whitespace-nowrap border-b-2 -mb-[1px] transition-colors cursor-pointer ${
                active
                  ? 'border-[var(--accent)] font-semibold text-[var(--accent)]'
                  : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {stream}
            </button>
          );
        })}
      </div>

      {/* Ledger-style syllabus rows */}
      <div className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
        {visibleCourses.map((course) => (
          <button
            key={course.id}
            type="button"
            onClick={() => setSelected(course)}
            className="group grid w-full grid-cols-1 items-center gap-3 py-7 text-left md:grid-cols-12 md:gap-6 hover:bg-[var(--surface-subtle)]/55 px-3 -mx-3 rounded-lg transition-colors cursor-pointer"
          >
            <div className="md:col-span-2">
              <p className="font-mono-data text-xs text-[var(--brass)]">{course.code}</p>
              <p className="text-xs text-[var(--ink-muted)] mt-0.5">{course.grade}</p>
            </div>
            <div className="md:col-span-5">
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors">
                {course.title}
              </h2>
              <p className="mt-1.5 text-sm text-[var(--ink-secondary)] line-clamp-2">
                {course.overview}
              </p>
            </div>
            <div className="md:col-span-3 text-xs text-[var(--ink-muted)]">
              <p>{course.schedule}</p>
              <p className="mt-0.5">{course.room} · {course.studentsCount} Students</p>
            </div>
            <div className="md:col-span-2 flex md:flex-col md:items-end justify-between gap-1">
              <span className="font-mono-data text-sm font-medium text-[var(--ink-primary)]">
                {course.passRate} pass
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)]">
                <span>Syllabus</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} syllabus`}
        >
          <button
            type="button"
            aria-label="Close syllabus modal"
            onClick={() => setSelected(null)}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px] cursor-pointer"
          />
          <div className="relative z-10 w-full max-w-xl rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[var(--brass)]">
                  <span className="font-mono-data">{selected.code}</span> · {selected.grade} · {selected.studentsCount} Students
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold text-[var(--ink-primary)]">
                  {selected.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close syllabus"
                onClick={() => setSelected(null)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {selected.overview}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-y border-[var(--border-hairline)] py-4 text-xs">
              <div>
                <p className="text-[var(--ink-muted)]">Timetable</p>
                <p className="mt-0.5 font-medium text-[var(--ink-primary)]">{selected.schedule}</p>
              </div>
              <div>
                <p className="text-[var(--ink-muted)]">Venue · Avg. Pass Rate</p>
                <p className="mt-0.5 font-medium text-[var(--ink-primary)]">
                  {selected.room} · <span className="font-mono-data">{selected.passRate}</span>
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-semibold text-[var(--ink-primary)] mb-2.5">
                Core Syllabus Topics
              </h3>
              <ul className="space-y-2 text-sm text-[var(--ink-secondary)] list-disc pl-5">
                {selected.syllabusTopics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-semibold text-[var(--ink-primary)] mb-2.5">
                Learning Outcomes
              </h3>
              <ul className="space-y-2 text-sm text-[var(--ink-secondary)] list-disc pl-5">
                {selected.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
