import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createCustomSubpart,
  createInquiryRecord,
  mergeProfileUpdate,
  validateInquiryForm,
  validateProfileForm,
  validateSubpartForm,
} from './subpartStore';

test('validateSubpartForm catches invalid fields and accepts valid input', () => {
  const bad = validateSubpartForm({
    title: 'Hi',
    category: 'Research & Notes',
    year: '26',
    summary: 'Short',
  });
  assert.ok(bad.title);
  assert.ok(bad.year);
  assert.ok(bad.summary);

  const ok = validateSubpartForm({
    title: 'Science Exhibition 2026',
    category: 'Student Projects',
    year: '2026',
    summary: 'Annual student-led working model exhibition hosted in Hall B.',
  });
  assert.deepEqual(ok, {});
});

test('createCustomSubpart generates unique slug and optional initial entry', () => {
  const first = createCustomSubpart(
    {
      title: 'Reading List',
      category: 'Reading List',
      year: '2026',
      summary: 'Curated science and mathematics books for senior grades.',
      initialEntry: 'Concepts of Physics — Vol. 1',
    },
    [],
    '2026-04-01T09:00:00.000Z',
  );
  assert.equal(first.id, 'reading-list');
  assert.equal(first.entries.length, 1);
  assert.equal(first.entries[0].heading, 'Concepts of Physics — Vol. 1');

  const second = createCustomSubpart(
    {
      title: 'Reading List',
      category: 'Reading List',
      year: '2026',
      summary: 'Supplementary Olympiad preparation reference titles.',
    },
    [first],
    '2026-04-02T09:00:00.000Z',
  );
  assert.equal(second.id, 'reading-list-2');
  assert.equal(second.entries.length, 0);
});

test('validateProfileForm and mergeProfileUpdate preserve untouched fields', () => {
  const invalid = validateProfileForm({
    name: 'A',
    title: '',
    department: 'Science',
    room: '204',
    email: 'invalid-email',
    phone: '',
    summary: 'Too short',
  });
  assert.ok(invalid.name && invalid.title && invalid.email && invalid.summary);

  const merged = mergeProfileUpdate(
    {
      name: 'Old Name',
      title: 'Old Title',
      department: 'Science',
      school: 'Kanya Vidyalaya School',
      location: 'Pune',
      employeeId: 'KV-104',
      room: '204',
      email: 'old@example.edu',
      phone: '123',
      officeHours: 'Mon–Fri',
      experienceYears: '16',
      headline: 'Headline',
      summary: 'Old summary',
      philosophy: 'Philosophy',
      quote: 'Quote',
      portraitUrl: '/img.jpg',
      portraitAlt: 'Portrait',
      campusBannerUrl: '/banner.jpg',
      campusBannerAlt: 'Banner',
      metrics: [],
    },
    {
      name: 'Prof. Ananya Deshmukh',
      title: 'Senior Faculty',
      department: 'Science & Mathematics',
      room: 'Room 208',
      email: 'ananya.d@kanyavidyalaya.edu.in',
      phone: '+91 20 2567 4410',
      summary: 'Educator with sixteen years guiding secondary students in core science.',
    },
  );
  assert.equal(merged.school, 'Kanya Vidyalaya School');
  assert.equal(merged.name, 'Prof. Ananya Deshmukh');
  assert.equal(merged.room, 'Room 208');
});

test('validateInquiryForm and createInquiryRecord handle validation cleanly', () => {
  const invalid = validateInquiryForm({
    senderName: '',
    senderRole: 'Parent',
    email: 'nope',
    subject: 'Hi',
    message: 'Short',
  });
  assert.ok(invalid.senderName && invalid.email && invalid.subject && invalid.message);

  const record = createInquiryRecord({
    senderName: ' Kavita Joshi ',
    senderRole: 'Parent',
    email: 'kavita.joshi@example.com',
    subject: ' Lab Schedule ',
    message: 'Could we meet this Thursday to review Grade 10 physics practicals?',
  });
  assert.equal(record.senderName, 'Kavita Joshi');
  assert.equal(record.subject, 'Lab Schedule');
  assert.match(record.id, /^inq-/);
});
