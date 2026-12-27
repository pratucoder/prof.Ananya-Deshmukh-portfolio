import { useState } from 'react';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import type { CustomSubpart, CustomSubpartEntry, ParsedRoute } from '../types/kvPortfolio';

interface CustomSubpartPageProps {
  subpart?: CustomSubpart;
  onNavigate: (next: ParsedRoute) => void;
  onAddEntry: (subpartId: string, entry: Omit<CustomSubpartEntry, 'id'>) => void;
  onDeleteEntry: (subpartId: string, entryId: string) => void;
  onDeleteSubpart: (subpartId: string) => void;
  onOpenMenu: () => void;
}

export function CustomSubpartPage({
  subpart,
  onNavigate,
  onAddEntry,
  onDeleteEntry,
  onDeleteSubpart,
  onOpenMenu,
}: CustomSubpartPageProps) {
  const [heading, setHeading] = useState('');
  const [meta, setMeta] = useState('');
  const [detail, setDetail] = useState('');
  const [formError, setFormError] = useState('');

  if (!subpart) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 py-20 text-center sm:px-6 md:px-10 animate-page-enter">
        <h1 className="font-display text-4xl font-semibold text-[var(--ink-primary)]">
          Portfolio Subpart Not Found
        </h1>
        <p className="mt-3 text-sm text-[var(--ink-secondary)]">
          This custom section may have been removed or renamed.
        </p>
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] cursor-pointer"
          >
            Back to Profile
          </button>
          <button
            type="button"
            onClick={onOpenMenu}
            className="rounded-lg border border-[var(--border-hairline)] px-5 py-2.5 text-sm font-medium text-[var(--ink-primary)] cursor-pointer"
          >
            Open Menu
          </button>
        </div>
      </div>
    );
  }

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (heading.trim().length < 2) {
      setFormError('Enter a heading for this entry.');
      return;
    }
    onAddEntry(subpart.id, {
      heading: heading.trim(),
      meta: meta.trim() || subpart.year,
      detail: detail.trim() || 'Added to this portfolio subpart.',
    });
    setHeading('');
    setMeta('');
    setDetail('');
    setFormError('');
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 md:px-10 md:py-14 animate-page-enter">
      <button
        type="button"
        onClick={() => onNavigate({ page: 'home' })}
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--accent)] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to Profile</span>
      </button>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--border-hairline)] pb-6">
        <div>
          <p className="text-xs font-medium text-[var(--brass)] mb-1">
            {subpart.category} · <span className="font-mono-data">{subpart.year}</span>
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink-primary)] text-balance">
            {subpart.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
            {subpart.summary}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onDeleteSubpart(subpart.id)}
          className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-[var(--border-hairline)] px-3.5 py-2 text-xs font-medium text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/35 cursor-pointer shrink-0"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Delete Subpart</span>
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
        {/* Entries list */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            Entries ({subpart.entries.length})
          </h2>

          {subpart.entries.length === 0 ? (
            <p className="rounded-xl border border-dashed border-[var(--border-hairline)] p-8 text-sm text-[var(--ink-muted)] text-center">
              No entries added to this subpart yet. Use the form on the right to add your first item.
            </p>
          ) : (
            <div className="divide-y divide-[var(--border-hairline)] rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] px-6">
              {subpart.entries.map((entry) => (
                <div key={entry.id} className="flex items-start justify-between gap-4 py-5">
                  <div>
                    <p className="text-xs text-[var(--brass)]">{entry.meta}</p>
                    <h3 className="mt-1 text-base font-semibold text-[var(--ink-primary)]">
                      {entry.heading}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {entry.detail}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove entry ${entry.heading}`}
                    onClick={() => onDeleteEntry(subpart.id, entry.id)}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950/40 dark:hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add entry form */}
        <form
          onSubmit={handleAdd}
          noValidate
          className="lg:col-span-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 space-y-4"
        >
          <h2 className="text-base font-semibold text-[var(--ink-primary)]">
            Add Entry to This Subpart
          </h2>

          <div>
            <label htmlFor="entry-heading" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
              Entry Heading
            </label>
            <input
              id="entry-heading"
              type="text"
              value={heading}
              onChange={(e) => {
                setHeading(e.target.value);
                if (formError) setFormError('');
              }}
              placeholder="e.g., Hydroelectric Turbine Model"
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            {formError && (
              <p className="mt-1 text-xs text-red-700 dark:text-red-400">{formError}</p>
            )}
          </div>

          <div>
            <label htmlFor="entry-meta" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
              Date / Subtitle (optional)
            </label>
            <input
              id="entry-meta"
              type="text"
              value={meta}
              onChange={(e) => setMeta(e.target.value)}
              placeholder="e.g., Grade 10 · February 2026"
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="entry-detail" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
              Description
            </label>
            <textarea
              id="entry-detail"
              rows={3}
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
              placeholder="Write a short note or outcome..."
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Entry</span>
          </button>
        </form>
      </div>
    </div>
  );
}
