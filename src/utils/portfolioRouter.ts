import type { BuiltInPageId, ParsedRoute } from '../types/kvPortfolio';

const BUILT_IN_PAGES = new Set<BuiltInPageId>([
  'home',
  'about',
  'academics',
  'achievements',
  'gallery',
  'contact',
]);

export function slugifySubpartTitle(input: string): string {
  const cleaned = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return cleaned || 'portfolio-subpart';
}

export function createUniqueSlug(title: string, existingIds: string[]): string {
  const base = slugifySubpartTitle(title);
  const taken = new Set(existingIds);
  if (!taken.has(base)) {
    return base;
  }
  let suffix = 2;
  while (taken.has(`${base}-${suffix}`)) {
    suffix += 1;
  }
  return `${base}-${suffix}`;
}

export function parseHashRoute(hash: string): ParsedRoute {
  const normalized = hash.replace(/^#\/?/, '').replace(/\/+$/, '').trim();
  if (!normalized || normalized === 'home') {
    return { page: 'home' };
  }
  if (BUILT_IN_PAGES.has(normalized as BuiltInPageId)) {
    return { page: normalized as BuiltInPageId };
  }
  if (normalized.startsWith('subpart/')) {
    const rawId = normalized.slice('subpart/'.length).trim();
    if (rawId) {
      return { page: 'subpart', subpartId: decodeURIComponent(rawId) };
    }
  }
  return { page: 'home' };
}

export function buildHashRoute(route: ParsedRoute): string {
  if (route.page === 'home') {
    return '#/';
  }
  if (route.page === 'subpart' && route.subpartId) {
    return `#/subpart/${encodeURIComponent(route.subpartId)}`;
  }
  return `#/${route.page}`;
}
