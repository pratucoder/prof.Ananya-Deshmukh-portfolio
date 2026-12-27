import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import type { EducatorProfile, InquirySubmission } from '../types/kvPortfolio';
import { validateInquiryForm } from '../utils/subpartStore';

interface ContactPageProps {
  profile: EducatorProfile;
  inquiries: InquirySubmission[];
  onSubmitInquiry: (input: {
    senderName: string;
    senderRole: 'Parent' | 'Student' | 'Colleague' | 'Visitor';
    email: string;
    subject: string;
    message: string;
  }) => void;
  onDeleteInquiry: (id: string) => void;
}

export function ContactPage({
  profile,
  inquiries,
  onSubmitInquiry,
  onDeleteInquiry,
}: ContactPageProps) {
  const [senderName, setSenderName] = useState('');
  const [senderRole, setSenderRole] = useState<
    'Parent' | 'Student' | 'Colleague' | 'Visitor'
  >('Parent');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateInquiryForm({
      senderName,
      senderRole,
      email,
      subject,
      message,
    });
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setSubmittedNotice(false);
      return;
    }
    onSubmitInquiry({ senderName, senderRole, email, subject, message });
    setSenderName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setErrors({});
    setSubmittedNotice(true);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 md:px-10 md:py-14 animate-page-enter">
      <div className="border-b border-[var(--border-hairline)] pb-6">
        <p className="text-xs font-medium text-[var(--brass)] mb-1">
          05. Contact &amp; Office Hours
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink-primary)] text-balance">
          Connect With {profile.name}
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[var(--ink-secondary)]">
          Parents, students, and visiting educators may request a meeting or leave a note using the inquiry form below.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
        {/* School office info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              Faculty Desk Details
            </h2>
            <dl className="divide-y divide-[var(--border-hairline)] text-sm">
              <div className="py-3">
                <dt className="text-xs text-[var(--ink-muted)]">Institution</dt>
                <dd className="mt-0.5 font-medium text-[var(--ink-primary)]">
                  {profile.school}
                </dd>
                <dd className="text-xs text-[var(--ink-secondary)]">{profile.location}</dd>
              </div>
              <div className="py-3">
                <dt className="text-xs text-[var(--ink-muted)]">Office Hours</dt>
                <dd className="mt-0.5 font-medium text-[var(--ink-primary)]">
                  {profile.officeHours}
                </dd>
                <dd className="text-xs text-[var(--ink-secondary)]">{profile.room}</dd>
              </div>
              <div className="py-3">
                <dt className="text-xs text-[var(--ink-muted)]">Email &amp; Phone (Demo)</dt>
                <dd className="mt-0.5 font-mono-data text-xs text-[var(--ink-primary)]">
                  {profile.email}
                </dd>
                <dd className="mt-0.5 text-xs text-[var(--ink-secondary)]">{profile.phone}</dd>
              </div>
            </dl>
          </div>

          {inquiries.length > 0 && (
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6">
              <h2 className="text-sm font-semibold text-[var(--ink-primary)] mb-3">
                Saved Messages ({inquiries.length})
              </h2>
              <div className="divide-y divide-[var(--border-hairline)]">
                {inquiries.map((item) => (
                  <div key={item.id} className="py-3 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[var(--ink-primary)] truncate">
                        {item.subject}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)]">
                        {item.senderName} · {item.senderRole}
                      </p>
                      <p className="mt-1 text-xs text-[var(--ink-secondary)] leading-relaxed">
                        {item.message}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Delete message ${item.subject}`}
                      onClick={() => onDeleteInquiry(item.id)}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950/40 dark:hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Inquiry form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 sm:p-8 space-y-5"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
            Send an Inquiry
          </h2>

          {submittedNotice && (
            <p className="rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-2.5 text-sm text-[var(--ink-primary)]">
              Your inquiry has been recorded locally in the Saved Messages panel.
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="inq-name" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
                Your Name
              </label>
              <input
                id="inq-name"
                type="text"
                value={senderName}
                onChange={(e) => {
                  setSenderName(e.target.value);
                  if (errors.senderName) setErrors((p) => ({ ...p, senderName: '' }));
                }}
                placeholder="e.g., Kavita Joshi"
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
              {errors.senderName && (
                <p className="mt-1 text-xs text-red-700 dark:text-red-400">{errors.senderName}</p>
              )}
            </div>

            <div>
              <label htmlFor="inq-role" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
                Role
              </label>
              <select
                id="inq-role"
                value={senderRole}
                onChange={(e) =>
                  setSenderRole(
                    e.target.value as 'Parent' | 'Student' | 'Colleague' | 'Visitor',
                  )
                }
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--accent)] focus:outline-none"
              >
                <option value="Parent">Parent</option>
                <option value="Student">Student</option>
                <option value="Colleague">Colleague</option>
                <option value="Visitor">Visitor</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="inq-email" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
                Email Address
              </label>
              <input
                id="inq-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                }}
                placeholder="name@example.com"
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-700 dark:text-red-400">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="inq-subject" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
                Subject
              </label>
              <input
                id="inq-subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject) setErrors((p) => ({ ...p, subject: '' }));
                }}
                placeholder="e.g., Grade 10 Lab Schedule"
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-red-700 dark:text-red-400">{errors.subject}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="inq-message" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
              Message
            </label>
            <textarea
              id="inq-message"
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((p) => ({ ...p, message: '' }));
              }}
              placeholder="Share your question or preferred meeting time..."
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-700 dark:text-red-400">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
          >
            Submit Inquiry
          </button>
        </form>
      </div>
    </div>
  );
}
