import { ExternalLink } from 'lucide-react';
import { BUILT_IN_NAV_ITEMS } from '../data/kvData';
import type { EducatorProfile, ParsedRoute } from '../types/kvPortfolio';

interface KvFooterProps {
  profile: EducatorProfile;
  onNavigate: (next: ParsedRoute) => void;
}

export function KvFooter({ profile, onNavigate }: KvFooterProps) {
  return (
    <footer className="mt-16 border-t-2 border-[var(--brass)] bg-footer-executive">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6 space-y-1.5">
            <p className="font-display text-3xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
              {profile.name}
            </p>
            <p className="text-sm font-medium text-[var(--accent)]">
              {profile.title} · {profile.school}
            </p>
            <p className="text-xs text-[var(--ink-muted)]">
              {profile.room} · {profile.officeHours}
            </p>
          </div>

          <div className="md:col-span-6 flex flex-col gap-3 md:items-end">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {BUILT_IN_NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate({ page: item.id })}
                  className="text-[var(--ink-secondary)] hover:text-[var(--accent)] underline-offset-4 hover:underline transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <p className="font-mono-data text-xs text-[var(--ink-muted)]">{profile.email}</p>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--border-hairline)] pt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[var(--ink-muted)]">
          <p>© 2026 {profile.name} · Academic Leadership Portfolio</p>
          <a
            href="https://dypcoeiincubationcentre.com/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)] underline underline-offset-4 decoration-[var(--accent)]/45 hover:text-[var(--secondary)] hover:decoration-[var(--secondary)] transition-colors"
          >
            <span>Designed by Incubation center,DYPCOEI</span>
            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
