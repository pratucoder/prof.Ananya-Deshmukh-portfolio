import { Menu } from 'lucide-react';
import type { ParsedRoute } from '../types/kvPortfolio';

interface KvHeaderProps {
  professorName: string;
  customCount: number;
  onNavigate: (next: ParsedRoute) => void;
  onOpenMenu: () => void;
}

export function KvHeader({
  professorName,
  customCount,
  onNavigate,
  onOpenMenu,
}: KvHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--surface)]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-4 sm:px-6 md:px-10">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] whitespace-nowrap shrink-0 cursor-pointer hover:text-[var(--accent)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {professorName}
        </button>

        <button
          type="button"
          id="kv-menu-button"
          aria-label={`Open portfolio menu (${6 + customCount} pages)`}
          onClick={onOpenMenu}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-semibold tracking-wide text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
          <span>Menu</span>
        </button>
      </div>
    </header>
  );
}
