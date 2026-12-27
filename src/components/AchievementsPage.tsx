import { useEffect, useState } from 'react';
import { Award, X } from 'lucide-react';
import { SCHOOL_HONORS } from '../data/kvData';
import type { SchoolHonor } from '../types/kvPortfolio';

const HONOR_FILTERS: ('All' | SchoolHonor['category'])[] = [
  'All',
  'Award',
  'Student Excellence',
  'Publication',
  'Workshop',
];

export function AchievementsPage() {
  const [filter, setFilter] = useState<'All' | SchoolHonor['category']>('All');
  const [activeHonor, setActiveHonor] = useState<SchoolHonor | null>(null);

  useEffect(() => {
    if (!activeHonor) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveHonor(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeHonor]);

  const items =
    filter === 'All'
      ? SCHOOL_HONORS
      : SCHOOL_HONORS.filter((h) => h.category === filter);

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 md:px-10 md:py-16 animate-page-enter">
      <div className="border-b border-[var(--border-hairline)] pb-6">
        <p className="text-xs font-semibold tracking-[0.08em] text-[var(--brass)] mb-2">
          Honors &amp; Recognition
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink-primary)] text-balance">
          Awards, Publications &amp; Student Milestones
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[var(--ink-secondary)]">
          Selected recognitions from sixteen years of academic service at Kanya Vidyalaya School.
        </p>
      </div>

      {/* Underline filter bar */}
      <div
        role="tablist"
        aria-label="Filter achievements by category"
        className="mt-6 flex flex-wrap items-center gap-6 border-b border-[var(--border-hairline)]"
      >
        {HONOR_FILTERS.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(cat)}
              className={`pb-3 text-sm whitespace-nowrap border-b-2 -mb-[1px] transition-colors cursor-pointer ${
                active
                  ? 'border-[var(--accent)] font-semibold text-[var(--accent)]'
                  : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Folio-style horizontal award rows */}
      <div className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
        {items.map((honor) => (
          <button
            key={honor.id}
            type="button"
            onClick={() => setActiveHonor(honor)}
            className="group grid w-full grid-cols-1 items-baseline gap-3 py-7 text-left md:grid-cols-12 md:gap-6 hover:bg-[var(--surface-subtle)]/55 px-3 -mx-3 rounded-lg transition-colors cursor-pointer"
          >
            <div className="md:col-span-2">
              <p className="font-display tabular-nums text-3xl font-semibold text-[var(--brass)] leading-none">
                {honor.year}
              </p>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">{honor.category}</p>
            </div>
            <div className="md:col-span-7">
              <h2 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors">
                {honor.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {honor.summary}
              </p>
              <p className="mt-2 text-xs text-[var(--ink-muted)]">
                {honor.issuer} · {honor.highlight}
              </p>
            </div>
            <div className="md:col-span-3 flex md:justify-end">
              <span className="text-xs font-semibold text-[var(--accent)] underline underline-offset-4 decoration-[var(--accent)]/40 group-hover:decoration-[var(--accent)]">
                View Citation
              </span>
            </div>
          </button>
        ))}
      </div>

      {activeHonor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate citation: ${activeHonor.title}`}
        >
          <button
            type="button"
            aria-label="Close citation overlay"
            onClick={() => setActiveHonor(null)}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px] cursor-pointer"
          />
          <div className="relative z-10 w-full max-w-lg rounded-2xl border-2 border-[var(--brass)]/50 bg-[var(--surface)] p-3 shadow-2xl">
            <div className="rounded-xl border border-[var(--border-hairline)] p-6 sm:p-8 text-center">
              <button
                type="button"
                aria-label="Close citation"
                onClick={() => setActiveHonor(null)}
                className="absolute right-6 top-6 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                <Award className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="text-xs text-[var(--brass)]">
                {activeHonor.category} · <span className="font-mono-data">{activeHonor.year}</span>
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[var(--ink-primary)] text-balance">
                {activeHonor.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
                {activeHonor.highlight} · {activeHonor.issuer}
              </p>

              <div className="my-6 border-y border-[var(--border-hairline)] py-5">
                <p className="font-display italic text-lg leading-relaxed text-[var(--ink-primary)]">
                  “{activeHonor.citation}”
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveHonor(null)}
                className="rounded-full bg-[var(--accent)] px-7 py-2.5 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                Close Citation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
