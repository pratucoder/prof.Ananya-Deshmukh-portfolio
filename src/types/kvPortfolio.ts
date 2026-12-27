export type ThemeMode = 'light' | 'dark';

export type BuiltInPageId =
  | 'home'
  | 'about'
  | 'academics'
  | 'achievements'
  | 'gallery'
  | 'contact';

export interface ParsedRoute {
  page: BuiltInPageId | 'subpart';
  subpartId?: string;
}

export interface ProfileMetric {
  label: string;
  value: string;
  detail: string;
}

export interface EducatorProfile {
  name: string;
  title: string;
  department: string;
  school: string;
  location: string;
  employeeId: string;
  room: string;
  email: string;
  phone: string;
  officeHours: string;
  experienceYears: string;
  headline: string;
  summary: string;
  philosophy: string;
  quote: string;
  portraitUrl: string;
  portraitAlt: string;
  campusBannerUrl: string;
  campusBannerAlt: string;
  metrics: ProfileMetric[];
}

export interface JourneyMilestone {
  id: string;
  period: string;
  role: string;
  institution: string;
  description: string;
}

export interface SchoolCourse {
  id: string;
  code: string;
  grade: string;
  title: string;
  stream: 'Science' | 'Mathematics' | 'Lab & Mentoring';
  schedule: string;
  room: string;
  studentsCount: number;
  passRate: string;
  overview: string;
  syllabusTopics: string[];
  outcomes: string[];
}

export interface SchoolHonor {
  id: string;
  title: string;
  category: 'Award' | 'Publication' | 'Workshop' | 'Student Excellence';
  year: string;
  issuer: string;
  highlight: string;
  summary: string;
  citation: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  date: string;
  location: string;
  imageUrl: string;
  alt: string;
  caption: string;
}

export type SubpartCategory =
  | 'Research & Notes'
  | 'Student Projects'
  | 'Workshops & Events'
  | 'Reading List'
  | 'Lesson Plans'
  | 'Custom Section';

export interface CustomSubpartEntry {
  id: string;
  heading: string;
  meta: string;
  detail: string;
}

export interface CustomSubpart {
  id: string;
  title: string;
  category: SubpartCategory;
  year: string;
  summary: string;
  entries: CustomSubpartEntry[];
  createdAt: string;
}

export interface InquirySubmission {
  id: string;
  senderName: string;
  senderRole: 'Parent' | 'Student' | 'Colleague' | 'Visitor';
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}
