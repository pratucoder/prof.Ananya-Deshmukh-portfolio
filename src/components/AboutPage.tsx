import { useState } from 'react';
import { Award, BookOpen, Compass, Landmark, Pencil, RotateCcw } from 'lucide-react';
import {
  ADVISORY_COMMITTEES,
  EDUCATION_CREDENTIALS,
  JOURNEY_MILESTONES,
  LEADERSHIP_PILLARS,
  PROFILE_FOCUS_DETAILS,
  SCHOOL_RESPONSIBILITIES,
} from '../data/kvData';
import type { EducatorProfile } from '../types/kvPortfolio';
import { validateProfileForm } from '../utils/subpartStore';

function getMonogram(fullName: string): string {
  const cleaned = fullName
    .replace(/\b(Prof|Dr|Mr|Mrs|Ms|Smt|Shri)\.?\s+/gi, '')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'KV';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const PILLAR_STYLES: Record<'navy' | 'teal' | 'burgundy', { bar: string; label: string }> = {
  navy: { bar: 'border-t-[var(--accent)]', label: 'text-[var(--accent)]' },
  teal: { bar: 'border-t-[var(--teal)]', label: 'text-[var(--teal)]' },
  burgundy: { bar: 'border-t-[var(--secondary)]', label: 'text-[var(--secondary)]' },
};

interface AboutPageProps {
  profile: EducatorProfile;
  onUpdateProfile: (input: {
    name: string;
    title: string;
    department: string;
    room: string;
    email: string;
    phone: string;
    summary: string;
  }) => void;
  onResetProfile: () => void;
}

export function AboutPage({
  profile,
  onUpdateProfile,
  onResetProfile,
}: AboutPageProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [title, setTitle] = useState(profile.title);
  const [department, setDepartment] = useState(profile.department);
  const [room, setRoom] = useState(profile.room);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [summary, setSummary] = useState(profile.summary);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  const openEditor = () => {
    setName(profile.name);
    setTitle(profile.title);
    setDepartment(profile.department);
    setRoom(profile.room);
    setEmail(profile.email);
    setPhone(profile.phone);
    setSummary(profile.summary);
    setErrors({});
    setSavedNotice(false);
    setEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateProfileForm({
      name,
      title,
      department,
      room,
      email,
      phone,
      summary,
    });
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    onUpdateProfile({ name, title, department, room, email, phone, summary });
    setEditing(false);
    setSavedNotice(true);
  };

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 md:px-10 md:py-16 animate-page-enter">
      <div className="text-center max-w-2xl mx-auto pb-10 border-b border-[var(--border-hairline)]">
        <p className="text-xs font-semibold tracking-[0.08em] text-[var(--brass)] mb-2">
          Educator Dossier
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink-primary)] text-balance">
          {profile.name}
        </h1>
        <p className="mt-2 text-sm text-[var(--ink-secondary)]">
          {profile.title} · {profile.school}
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={openEditor}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit Demo Profile</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onResetProfile();
              setEditing(false);
              setSavedNotice(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {savedNotice && (
        <p className="mt-6 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--ink-primary)] text-center">
          Profile updates saved locally and synced across all pages.
        </p>
      )}

      {editing && (
        <form
          onSubmit={handleSave}
          noValidate
          className="mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 sm:p-8 space-y-4"
        >
          <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            Update Educator Details
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prof-name" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
              />
              {errors.name && <p className="mt-1 text-xs text-red-700 dark:text-red-400">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="prof-title" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
                Designation
              </label>
              <input
                id="prof-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
              />
              {errors.title && <p className="mt-1 text-xs text-red-700 dark:text-red-400">{errors.title}</p>}
            </div>
            <div>
              <label htmlFor="prof-dept" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
                Department
              </label>
              <input
                id="prof-dept"
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
              />
            </div>
            <div>
              <label htmlFor="prof-room" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
                Staffroom / Cabin
              </label>
              <input
                id="prof-room"
                type="text"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
              />
            </div>
            <div>
              <label htmlFor="prof-email" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
                School Email
              </label>
              <input
                id="prof-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
              />
              {errors.email && <p className="mt-1 text-xs text-red-700 dark:text-red-400">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="prof-phone" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
                Desk Phone
              </label>
              <input
                id="prof-phone"
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
              />
            </div>
          </div>
          <div>
            <label htmlFor="prof-summary" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
              Short Biography
            </label>
            <textarea
              id="prof-summary"
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink-primary)]"
            />
            {errors.summary && <p className="mt-1 text-xs text-red-700 dark:text-red-400">{errors.summary}</p>}
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-full px-4 py-2 text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] cursor-pointer"
            >
              Save Profile
            </button>
          </div>
        </form>
      )}

      {/* Executive dossier header band — zero profile photo */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        <aside className="lg:col-span-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] overflow-hidden">
          <div className="bg-banner-executive px-6 py-7 text-[var(--banner-ink)]">
            <div className="flex items-center justify-between gap-4">
              <div
                aria-hidden="true"
                className="flex h-14 w-14 items-center justify-center rounded-full border border-[#e0b972]/60 bg-white/10 font-display text-2xl font-semibold tracking-wide text-[#f8f3eb]"
              >
                {getMonogram(profile.name)}
              </div>
              <div className="text-right">
                <p className="font-mono-data text-[11px] uppercase tracking-[0.1em] text-[#e0b972]">
                  Faculty ID
                </p>
                <p className="font-mono-data text-sm font-medium text-[#f8f3eb]">
                  {profile.employeeId}
                </p>
              </div>
            </div>
            <p className="mt-5 font-display text-lg leading-snug italic text-[#f8f3eb]/95">
              “{PROFILE_FOCUS_DETAILS.officeMotto}”
            </p>
          </div>

          <dl className="divide-y divide-[var(--border-hairline)] px-6 py-2 text-sm">
            <div className="py-3.5">
              <dt className="font-mono-data text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                Office Location
              </dt>
              <dd className="mt-0.5 font-medium text-[var(--ink-primary)]">{profile.room}</dd>
            </div>
            <div className="py-3.5">
              <dt className="font-mono-data text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                Institution Email
              </dt>
              <dd className="mt-0.5 font-mono-data text-xs text-[var(--accent)] break-all">
                {profile.email}
              </dd>
            </div>
            <div className="py-3.5">
              <dt className="font-mono-data text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                Direct Line
              </dt>
              <dd className="mt-0.5 font-mono-data text-xs text-[var(--ink-primary)]">
                {profile.phone}
              </dd>
            </div>
            <div className="py-3.5">
              <dt className="font-mono-data text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                Consultation Hours
              </dt>
              <dd className="mt-0.5 text-xs text-[var(--ink-secondary)]">{profile.officeHours}</dd>
            </div>
            <div className="py-3.5">
              <dt className="font-mono-data text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                Languages
              </dt>
              <dd className="mt-0.5 text-xs font-medium text-[var(--ink-primary)]">
                {PROFILE_FOCUS_DETAILS.languages.join(' · ')}
              </dd>
            </div>
          </dl>
        </aside>

        <div className="lg:col-span-8 flex flex-col gap-6">
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-band-champagne p-7 sm:p-9">
            <div className="flex items-center gap-2 text-[var(--brass)] mb-3">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <p className="font-mono-data text-[11px] font-medium uppercase tracking-[0.1em]">
                Executive Biography
              </p>
            </div>
            <h2 className="font-display text-3xl font-semibold text-[var(--ink-primary)] mb-4">
              Stewardship &amp; Academic Vision
            </h2>
            <p className="text-base leading-[1.75] text-[var(--ink-primary)]/90">
              {profile.summary}
            </p>
            <p className="mt-4 text-base leading-[1.75] text-[var(--ink-secondary)]">
              {profile.philosophy}
            </p>
          </section>

          <section className="rounded-2xl border border-[var(--border-hairline)] bg-band-sage p-7 sm:p-8">
            <div className="flex items-center gap-2 text-[var(--teal)] mb-3">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <p className="font-mono-data text-[11px] font-medium uppercase tracking-[0.1em]">
                Core Focus Areas
              </p>
            </div>
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] mb-4">
              Scholarly &amp; Administrative Priorities
            </h2>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROFILE_FOCUS_DETAILS.focusAreas.map((area, index) => (
                <li
                  key={area}
                  className="flex items-start gap-3 border-t border-[var(--border-hairline)] pt-3 text-sm text-[var(--ink-primary)]"
                >
                  <span className="font-mono-data text-xs font-medium text-[var(--teal)] pt-0.5">
                    0{index + 1}
                  </span>
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* Three pillars of institutional leadership */}
      <section className="mt-14">
        <div className="mb-6">
          <p className="font-mono-data text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--secondary)] mb-1">
            Governance Framework
          </p>
          <h2 className="font-display text-3xl font-semibold text-[var(--ink-primary)]">
            Three Pillars of Leadership
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {LEADERSHIP_PILLARS.map((pillar) => {
            const style = PILLAR_STYLES[pillar.accent];
            return (
              <div
                key={pillar.title}
                className={`rounded-2xl border border-[var(--border-hairline)] border-t-4 ${style.bar} bg-[var(--surface)] p-6 sm:p-7`}
              >
                <p className={`font-display text-2xl font-semibold ${style.label} mb-2`}>
                  {pillar.numeral}
                </p>
                <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {pillar.summary}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Academic qualifications & credentials */}
      <section className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
        <div className="lg:col-span-6">
          <div className="flex items-center gap-2 text-[var(--accent)] mb-1">
            <Award className="h-4 w-4" aria-hidden="true" />
            <p className="font-mono-data text-[11px] font-medium uppercase tracking-[0.1em]">
              Credentials
            </p>
          </div>
          <h2 className="font-display text-3xl font-semibold text-[var(--ink-primary)] mb-5">
            Academic Qualifications
          </h2>
          <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {EDUCATION_CREDENTIALS.map((cred) => (
              <div key={cred.degree} className="py-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                    {cred.degree}
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] mt-0.5">{cred.institution}</p>
                  <p className="text-xs font-medium text-[var(--teal)] mt-1">{cred.distinction}</p>
                </div>
                <span className="font-mono-data text-xs text-[var(--brass)] shrink-0 sm:pt-1">
                  {cred.year}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="flex items-center gap-2 text-[var(--secondary)] mb-1">
            <Landmark className="h-4 w-4" aria-hidden="true" />
            <p className="font-mono-data text-[11px] font-medium uppercase tracking-[0.1em]">
              Appointments
            </p>
          </div>
          <h2 className="font-display text-3xl font-semibold text-[var(--ink-primary)] mb-5">
            Advisory Committees &amp; Boards
          </h2>
          <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {ADVISORY_COMMITTEES.map((item) => (
              <div key={item.body} className="py-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                    {item.body}
                  </h3>
                  <p className="text-xs text-[var(--secondary)] font-medium mt-0.5">{item.role}</p>
                </div>
                <span className="font-mono-data text-xs text-[var(--ink-muted)] shrink-0 sm:pt-1">
                  {item.tenure}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career & institutional timeline */}
      <section className="mt-14">
        <p className="font-mono-data text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--brass)] mb-1">
          Chronology
        </p>
        <h2 className="font-display text-3xl font-semibold text-[var(--ink-primary)] mb-5">
          Career &amp; Leadership Timeline
        </h2>
        <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {JOURNEY_MILESTONES.map((ms) => (
            <div key={ms.id} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
              <p className="sm:col-span-3 font-mono-data text-xs text-[var(--brass)] pt-1">
                {ms.period}
              </p>
              <div className="sm:col-span-9">
                <h3 className="text-base font-semibold text-[var(--ink-primary)]">{ms.role}</h3>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">{ms.institution}</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {ms.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Institutional responsibilities */}
      <section className="mt-14">
        <h2 className="font-display text-3xl font-semibold text-[var(--ink-primary)] mb-5">
          Institutional Responsibilities
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SCHOOL_RESPONSIBILITIES.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5"
            >
              <p className="font-mono-data text-xs font-medium text-[var(--teal)] mb-2">
                0{idx + 1}
              </p>
              <h3 className="text-sm font-semibold text-[var(--ink-primary)]">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
