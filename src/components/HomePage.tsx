import { ArrowRight, Plus } from 'lucide-react';
import { BUILT_IN_NAV_ITEMS } from '../data/kvData';
import type {
  CustomSubpart,
  EducatorProfile,
  ParsedRoute,
} from '../types/kvPortfolio';
import { KvImage } from './KvImage';

interface HomePageProps {
  profile: EducatorProfile;
  customSubparts: CustomSubpart[];
  onNavigate: (next: ParsedRoute) => void;
  onOpenMenu: () => void;
}

const KPI_COLOR_CLASSES = [
  'text-[var(--accent)]',
  'text-[var(--teal)]',
  'text-[var(--secondary)]',
  'text-[var(--brass)]',
];

export function HomePage({
  profile,
  customSubparts,
  onNavigate,
  onOpenMenu,
}: HomePageProps) {
  return (
    <div className="animate-page-enter">
      {/* Executive Principal / Professor Split Hero on multi-color canvas gradient */}
      <section className="mx-auto max-w-[1200px] px-4 pt-10 pb-14 sm:px-6 md:px-10 md:pt-14 md:pb-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial lead & CTA on left */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <p className="text-xs font-semibold tracking-[0.06em] text-[var(--secondary)] mb-3">
              {profile.title} · {profile.school}
            </p>
            <h1 className="font-display text-balance text-[clamp(2.5rem,4.9vw,4.25rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-[var(--ink-primary)]">
              {profile.headline}
            </h1>
            <p className="mt-5 max-w-[58ch] text-base leading-[1.7] text-[var(--ink-secondary)]">
              {profile.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onOpenMenu}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer whitespace-nowrap shadow-sm"
              >
                <span>Open Portfolio Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'about' })}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-primary)] border-b-2 border-[var(--brass)] pb-0.5 hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Executive Dossier</span>
              </button>
            </div>

            {/* Multi-color executive KPI row */}
            <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[var(--border-hairline)] pt-7 sm:grid-cols-4">
              {profile.metrics.map((metric, idx) => (
                <div key={metric.label}>
                  <p
                    className={`font-display tabular-nums text-[2.2rem] font-semibold leading-none ${KPI_COLOR_CLASSES[idx % KPI_COLOR_CLASSES.length]}`}
                  >
                    {metric.value}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-[var(--ink-primary)]">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--ink-muted)]">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Sculptural Arch-Topped Portrait Frame on right */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center lg:items-end">
            <div className="relative w-full max-w-[356px]">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-full w-full rounded-t-[190px] rounded-b-2xl border-2 border-[var(--brass)]/50 bg-[var(--accent-soft)]/70"
              />
              <div className="relative overflow-hidden rounded-t-[190px] rounded-b-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-2 shadow-sm">
                <KvImage
                  src={profile.portraitUrl}
                  alt={profile.portraitAlt}
                  title={profile.name}
                  loading="eager"
                  className="aspect-[3/4] w-full rounded-t-[182px] rounded-b-xl"
                  imgClassName="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="mt-6 w-full max-w-[356px] text-center lg:text-right">
              <p className="font-display text-2xl font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
                {profile.name}
              </p>
              <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                {profile.department}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Rich Multi-Stop Navy -> Teal -> Burgundy Statement Ribbon */}
      <section className="w-full bg-banner-executive text-[var(--banner-ink)]">
        <div className="mx-auto max-w-[1000px] px-6 py-14 text-center sm:py-16">
          <p className="text-xs font-medium tracking-[0.06em] text-[var(--banner-ink)]/80 mb-4">
            Leadership Vision · {profile.school}
          </p>
          <blockquote className="font-display italic text-[clamp(1.45rem,2.9vw,2.35rem)] font-medium leading-[1.32] text-balance">
            “{profile.quote}”
          </blockquote>
          <p className="mt-5 text-xs text-[var(--banner-ink)]/80">
            {profile.name} · {profile.title}
          </p>
        </div>
      </section>

      {/* Champagne-Parchment Banded Ledger Directory */}
      <section className="w-full bg-band-champagne border-b border-[var(--border-hairline)]">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 md:px-10 md:py-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.06em] text-[var(--teal)] mb-1.5">
                Portfolio Directory
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
                Sections &amp; Subparts
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenMenu}
              className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full bg-[var(--secondary)] px-5 py-2 text-xs font-semibold text-white hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Subpart</span>
            </button>
          </div>

          <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {BUILT_IN_NAV_ITEMS.filter((item) => item.id !== 'home').map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate({ page: item.id })}
                className="group grid w-full grid-cols-1 items-center gap-2 py-6 text-left transition-colors hover:bg-[var(--surface)]/65 px-3 -mx-3 rounded-lg md:grid-cols-12 md:gap-6 cursor-pointer"
              >
                <span className="md:col-span-1 font-mono-data text-xs font-medium text-[var(--brass)]">
                  0{idx + 1}
                </span>
                <span className="md:col-span-4 font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors">
                  {item.label}
                </span>
                <span className="md:col-span-5 text-sm text-[var(--ink-secondary)]">
                  {item.shortDesc}
                </span>
                <span className="md:col-span-2 inline-flex items-center md:justify-end gap-1.5 text-xs font-semibold text-[var(--accent)]">
                  <span>Open</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </button>
            ))}

            {customSubparts.map((subpart, idx) => (
              <button
                key={subpart.id}
                type="button"
                onClick={() => onNavigate({ page: 'subpart', subpartId: subpart.id })}
                className="group grid w-full grid-cols-1 items-center gap-2 py-6 text-left transition-colors hover:bg-[var(--surface)]/65 px-3 -mx-3 rounded-lg md:grid-cols-12 md:gap-6 cursor-pointer"
              >
                <span className="md:col-span-1 font-mono-data text-xs font-medium text-[var(--teal)]">
                  {String(idx + 6).padStart(2, '0')}
                </span>
                <span className="md:col-span-4 font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors">
                  {subpart.title}
                </span>
                <span className="md:col-span-5 text-sm text-[var(--ink-secondary)] line-clamp-2">
                  {subpart.summary}
                </span>
                <span className="md:col-span-2 inline-flex items-center md:justify-end gap-1.5 text-xs font-semibold text-[var(--secondary)]">
                  <span>{subpart.year}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Sage-Mist Banded Office of the Principal Snapshot */}
      <section className="w-full bg-band-sage">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] shadow-sm lg:grid-cols-12">
            <div className="lg:col-span-7">
              <KvImage
                src={profile.campusBannerUrl}
                alt={profile.campusBannerAlt}
                title={profile.school}
                className="h-full min-h-[260px] w-full"
                imgClassName="h-full w-full object-cover object-center"
              />
            </div>
            <div className="lg:col-span-5 flex flex-col justify-center p-8 sm:p-10">
              <p className="text-xs font-semibold tracking-[0.06em] text-[var(--secondary)] mb-2">
                Office of the Principal
              </p>
              <h2 className="font-display text-3xl font-semibold text-[var(--ink-primary)]">
                {profile.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {profile.school}, {profile.location}. Academic collaborators, institutional partners, parents, and students may request appointments during office hours.
              </p>
              <dl className="mt-6 space-y-2.5 border-t border-[var(--border-hairline)] pt-5 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--ink-muted)]">Office Hours</dt>
                  <dd className="font-medium text-[var(--ink-primary)] text-right">{profile.officeHours}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--ink-muted)]">Chamber</dt>
                  <dd className="font-medium text-[var(--ink-primary)] text-right">{profile.room}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--ink-muted)]">ID</dt>
                  <dd className="font-mono-data text-[var(--ink-primary)] text-right">{profile.employeeId}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'contact' })}
                className="mt-7 inline-flex w-fit items-center gap-2 rounded-full border border-[var(--accent)] px-5 py-2 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors cursor-pointer"
              >
                <span>Contact Office</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
