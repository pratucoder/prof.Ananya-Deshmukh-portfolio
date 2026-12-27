import { useEffect, useState } from 'react';
import {
  ChevronRight,
  Moon,
  Plus,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import { BUILT_IN_NAV_ITEMS, SUBPART_CATEGORIES } from '../data/kvData';
import type {
  CustomSubpart,
  ParsedRoute,
  SubpartCategory,
  ThemeMode,
} from '../types/kvPortfolio';
import { validateSubpartForm } from '../utils/subpartStore';

interface PortfolioMenuDrawerProps {
  open: boolean;
  route: ParsedRoute;
  schoolName: string;
  customSubparts: CustomSubpart[];
  theme: ThemeMode;
  onClose: () => void;
  onNavigate: (next: ParsedRoute) => void;
  onCreateSubpart: (input: {
    title: string;
    category: SubpartCategory;
    year: string;
    summary: string;
    initialEntry?: string;
  }) => void;
  onDeleteSubpart: (id: string) => void;
  onToggleTheme: (next: ThemeMode) => void;
}

export function PortfolioMenuDrawer({
  open,
  route,
  schoolName,
  customSubparts,
  theme,
  onClose,
  onNavigate,
  onCreateSubpart,
  onDeleteSubpart,
  onToggleTheme,
}: PortfolioMenuDrawerProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<SubpartCategory>('Student Projects');
  const [year, setYear] = useState('2026');
  const [summary, setSummary] = useState('');
  const [initialEntry, setInitialEntry] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) {
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateSubpartForm({
      title,
      category,
      year,
      summary,
      initialEntry,
    });
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    onCreateSubpart({ title, category, year, summary, initialEntry });
    setTitle('');
    setYear('2026');
    setSummary('');
    setInitialEntry('');
    setErrors({});
    setShowAddForm(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio menu and subparts manager"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close menu overlay"
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Slide-out panel */}
      <aside className="relative z-10 flex h-full w-full max-w-[420px] flex-col border-l border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--ink-primary)] shadow-2xl animate-drawer-enter">
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-6 py-4">
          <div>
            <p className="font-display text-xl font-semibold leading-tight text-[var(--ink-primary)]">
              Portfolio Menu
            </p>
            <p className="text-xs text-[var(--ink-muted)]">{schoolName}</p>
          </div>
          <button
            type="button"
            aria-label="Close portfolio menu"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)] cursor-pointer transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-7">
          {/* Core built-in pages */}
          <div>
            <h2 className="text-xs font-semibold text-[var(--ink-muted)] mb-3">
              Main Pages
            </h2>
            <nav aria-label="All portfolio pages" className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {BUILT_IN_NAV_ITEMS.map((item) => {
                const isActive = route.page === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => {
                      onNavigate({ page: item.id });
                      onClose();
                    }}
                    className={`flex w-full items-center justify-between gap-3 py-3 text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--ink-primary)] hover:text-[var(--accent)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className={`text-sm ${isActive ? 'font-semibold' : 'font-medium'}`}>
                        {item.label}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)] truncate">
                        {item.shortDesc}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Custom Portfolio Subparts section */}
          <div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="text-xs font-semibold text-[var(--ink-muted)]">
                Custom Subparts ({customSubparts.length})
              </h2>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm((prev) => !prev);
                  setErrors({});
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className={`h-3.5 w-3.5 transition-transform ${showAddForm ? 'rotate-45' : ''}`} aria-hidden="true" />
                <span>{showAddForm ? 'Close Form' : 'Add Subpart'}</span>
              </button>
            </div>

            {showAddForm && (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mb-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4 space-y-3"
              >
                <p className="text-sm font-semibold text-[var(--ink-primary)]">
                  Create Portfolio Subpart
                </p>

                <div>
                  <label htmlFor="subpart-title" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
                    Subpart Title
                  </label>
                  <input
                    id="subpart-title"
                    type="text"
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
                    }}
                    placeholder="e.g., Science Exhibition 2026"
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.title && (
                    <p className="mt-1 text-xs text-red-700 dark:text-red-400">{errors.title}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="subpart-category" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
                      Category
                    </label>
                    <select
                      id="subpart-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as SubpartCategory)}
                      className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-2.5 py-2 text-xs text-[var(--ink-primary)] focus:border-[var(--accent)] focus:outline-none"
                    >
                      {SUBPART_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="subpart-year" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
                      Year
                    </label>
                    <input
                      id="subpart-year"
                      type="text"
                      value={year}
                      onChange={(e) => {
                        setYear(e.target.value);
                        if (errors.year) setErrors((prev) => ({ ...prev, year: '' }));
                      }}
                      placeholder="2026"
                      className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-2 text-xs font-mono-data text-[var(--ink-primary)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    {errors.year && (
                      <p className="mt-1 text-xs text-red-700 dark:text-red-400">{errors.year}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="subpart-summary" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
                    Brief Description
                  </label>
                  <textarea
                    id="subpart-summary"
                    rows={2}
                    value={summary}
                    onChange={(e) => {
                      setSummary(e.target.value);
                      if (errors.summary) setErrors((prev) => ({ ...prev, summary: '' }));
                    }}
                    placeholder="What will visitors read in this new section?"
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.summary && (
                    <p className="mt-1 text-xs text-red-700 dark:text-red-400">{errors.summary}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="subpart-entry" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
                    First Highlight (optional)
                  </label>
                  <input
                    id="subpart-entry"
                    type="text"
                    value={initialEntry}
                    onChange={(e) => setInitialEntry(e.target.value)}
                    placeholder="e.g., Grade 9 Optics Working Models"
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddForm(false);
                      setErrors({});
                    }}
                    className="rounded-lg px-3 py-2 text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
                  >
                    Save Subpart
                  </button>
                </div>
              </form>
            )}

            {customSubparts.length === 0 ? (
              <p className="rounded-lg border border-dashed border-[var(--border-hairline)] px-4 py-4 text-xs text-[var(--ink-muted)]">
                No custom subparts yet. Use Add Subpart above to create a new page in your portfolio menu.
              </p>
            ) : (
              <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {customSubparts.map((subpart) => {
                  const isActive =
                    route.page === 'subpart' && route.subpartId === subpart.id;
                  return (
                    <div
                      key={subpart.id}
                      className="flex items-center justify-between gap-2 py-2.5"
                    >
                      <button
                        type="button"
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => {
                          onNavigate({ page: 'subpart', subpartId: subpart.id });
                          onClose();
                        }}
                        className={`min-w-0 flex-1 text-left cursor-pointer ${
                          isActive
                            ? 'text-[var(--accent)]'
                            : 'text-[var(--ink-primary)] hover:text-[var(--accent)]'
                        }`}
                      >
                        <p className={`truncate text-sm ${isActive ? 'font-semibold' : 'font-medium'}`}>
                          {subpart.title}
                        </p>
                        <p className="truncate text-xs text-[var(--ink-muted)]">
                          {subpart.category} · {subpart.year}
                        </p>
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete subpart ${subpart.title}`}
                        onClick={() => onDeleteSubpart(subpart.id)}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950/40 dark:hover:text-red-400 cursor-pointer transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Bottom theme control inside drawer */}
        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] px-6 py-3.5">
          <span className="text-xs font-medium text-[var(--ink-secondary)]">Appearance</span>
          <div
            role="group"
            aria-label="Color theme"
            className="inline-flex items-center gap-1 rounded-lg bg-[var(--surface-subtle)] p-1"
          >
            <button
              type="button"
              aria-pressed={theme === 'light'}
              onClick={() => onToggleTheme('light')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                theme === 'light'
                  ? 'bg-[var(--surface)] text-[var(--ink-primary)] shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Light</span>
            </button>
            <button
              type="button"
              aria-pressed={theme === 'dark'}
              onClick={() => onToggleTheme('dark')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'bg-[var(--surface)] text-[var(--ink-primary)] shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Dark</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
