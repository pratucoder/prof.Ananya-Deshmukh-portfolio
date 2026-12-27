import type {
  CustomSubpart,
  CustomSubpartEntry,
  EducatorProfile,
  InquirySubmission,
  SubpartCategory,
} from '../types/kvPortfolio';
import { createUniqueSlug } from './portfolioRouter';

export interface SubpartFormInput {
  title: string;
  category: SubpartCategory;
  year: string;
  summary: string;
  initialEntry?: string;
}

export interface ProfileFormInput {
  name: string;
  title: string;
  department: string;
  room: string;
  email: string;
  phone: string;
  summary: string;
}

export interface InquiryFormInput {
  senderName: string;
  senderRole: 'Parent' | 'Student' | 'Colleague' | 'Visitor';
  email: string;
  subject: string;
  message: string;
}

export interface FieldErrors {
  [key: string]: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSubpartForm(input: SubpartFormInput): FieldErrors {
  const errors: FieldErrors = {};
  const title = input.title.trim();
  const summary = input.summary.trim();
  const year = input.year.trim();

  if (title.length < 3) {
    errors.title = 'Enter a subpart title of at least 3 characters.';
  } else if (title.length > 60) {
    errors.title = 'Keep the subpart title under 60 characters.';
  }

  if (summary.length < 10) {
    errors.summary = 'Write a brief description (at least 10 characters).';
  }

  if (year && !/^\d{4}(\s*[-–]\s*\d{2,4})?$/.test(year)) {
    errors.year = 'Use a valid year format such as 2026 or 2025-26.';
  }

  return errors;
}

export function createCustomSubpart(
  input: SubpartFormInput,
  existing: CustomSubpart[],
  nowIso = new Date().toISOString(),
): CustomSubpart {
  const id = createUniqueSlug(
    input.title,
    existing.map((s) => s.id),
  );
  const initialLine = input.initialEntry?.trim();
  const entries: CustomSubpartEntry[] = initialLine
    ? [
        {
          id: `${id}-entry-1`,
          heading: initialLine,
          meta: input.year.trim() || String(new Date().getFullYear()),
          detail: 'Added during section setup. Edit or add more highlights anytime.',
        },
      ]
    : [];

  return {
    id,
    title: input.title.trim(),
    category: input.category,
    year: input.year.trim() || String(new Date().getFullYear()),
    summary: input.summary.trim(),
    entries,
    createdAt: nowIso,
  };
}

export function validateProfileForm(input: ProfileFormInput): FieldErrors {
  const errors: FieldErrors = {};
  if (input.name.trim().length < 3) {
    errors.name = 'Name must be at least 3 characters.';
  }
  if (input.title.trim().length < 3) {
    errors.title = 'Designation is required.';
  }
  if (!EMAIL_RE.test(input.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (input.summary.trim().length < 16) {
    errors.summary = 'Please provide a short educator bio (at least 16 characters).';
  }
  return errors;
}

export function mergeProfileUpdate(
  current: EducatorProfile,
  input: ProfileFormInput,
): EducatorProfile {
  return {
    ...current,
    name: input.name.trim(),
    title: input.title.trim(),
    department: input.department.trim() || current.department,
    room: input.room.trim() || current.room,
    email: input.email.trim(),
    phone: input.phone.trim() || current.phone,
    summary: input.summary.trim(),
  };
}

export function validateInquiryForm(input: InquiryFormInput): FieldErrors {
  const errors: FieldErrors = {};
  if (input.senderName.trim().length < 2) {
    errors.senderName = 'Please enter your full name.';
  }
  if (!EMAIL_RE.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject line.';
  }
  if (input.message.trim().length < 10) {
    errors.message = 'Write at least 10 characters in your message.';
  }
  return errors;
}

export function createInquiryRecord(
  input: InquiryFormInput,
  nowIso = new Date().toISOString(),
): InquirySubmission {
  return {
    id: `inq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    senderName: input.senderName.trim(),
    senderRole: input.senderRole,
    email: input.email.trim(),
    subject: input.subject.trim(),
    message: input.message.trim(),
    submittedAt: nowIso,
  };
}

export function safeLoadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function safeSaveJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
