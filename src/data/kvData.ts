import type {
  BuiltInPageId,
  CustomSubpart,
  EducatorProfile,
  GalleryItem,
  JourneyMilestone,
  SchoolCourse,
  SchoolHonor,
  SubpartCategory,
} from '../types/kvPortfolio';

export const KV_STORAGE_KEYS = {
  theme: 'kv-portfolio-theme',
  profile: 'kv-portfolio-profile-v2',
  subparts: 'kv-portfolio-subparts-v1',
  inquiries: 'kv-portfolio-inquiries-v1',
};

export const BUILT_IN_NAV_ITEMS: {
  id: BuiltInPageId;
  label: string;
  shortDesc: string;
}[] = [
  { id: 'home', label: 'Profile', shortDesc: 'Overview, portrait, and key teaching highlights' },
  { id: 'about', label: 'About', shortDesc: 'Career timeline, education, and editable profile' },
  { id: 'academics', label: 'Academics', shortDesc: 'Subjects, grade schedules, and syllabus notes' },
  { id: 'achievements', label: 'Achievements', shortDesc: 'Awards, workshops, and student board honors' },
  { id: 'gallery', label: 'Gallery', shortDesc: 'Campus veranda, laboratory, classroom, and library' },
  { id: 'contact', label: 'Contact', shortDesc: 'Office hours and parent or student inquiry desk' },
];

export const SUBPART_CATEGORIES: SubpartCategory[] = [
  'Research & Notes',
  'Student Projects',
  'Workshops & Events',
  'Reading List',
  'Lesson Plans',
  'Custom Section',
];

export const DEFAULT_PROFILE: EducatorProfile = {
  name: 'Prof. Ananya Deshmukh',
  title: 'Principal & Senior Professor',
  department: 'Office of Academic Leadership · Kanya Vidyalaya',
  school: 'Kanya Vidyalaya',
  location: 'Shivajinagar, Pune · Maharashtra',
  employeeId: 'KV-DIR-001',
  room: 'Principal’s Office · Academic Block A',
  email: 'principal@kanyavidyalaya.edu.in',
  phone: '+91 20 2567 4410',
  officeHours: 'Monday to Friday · 2:15 PM – 4:00 PM',
  experienceYears: '16',
  headline: 'Academic leadership rooted in scholarship, integrity, and vision.',
  summary:
    'Principal and Senior Professor of Physical Sciences at Kanya Vidyalaya with sixteen years leading curriculum reform, faculty mentorship, laboratory modernization, and holistic student excellence across secondary and senior cohorts.',
  philosophy:
    'An enduring educational institution balances rigorous inquiry with humane stewardship. As Principal and Professor, my priority is equipping faculty with clarity, giving students disciplined foundations in science and reasoning, and cultivating confident young leaders ready to serve society.',
  quote:
    'True academic leadership does not chase accolades; it builds a calm culture where teachers thrive, students question deeply, and integrity guides every decision.',
  portraitUrl: '/src/assets/images/kv_professor_portrait_1798359336162.jpg',
  portraitAlt:
    'Portrait of Prof. Ananya Deshmukh, Principal and Senior Professor at Kanya Vidyalaya, standing along the sunlit heritage veranda',
  campusBannerUrl: '/src/assets/images/kv_campus_garden_1798359361982.jpg',
  campusBannerAlt:
    'Sunlit sandstone veranda and shaded garden walkway outside the Principal’s Office at Kanya Vidyalaya',
  metrics: [
    { label: 'Years Leadership', value: '16+', detail: 'Academic & institutional service' },
    { label: 'Faculty Mentored', value: '42', detail: 'Across sciences & humanities' },
    { label: 'Board Distinction', value: '98.4%', detail: '5-year cohort average' },
    { label: 'National Honors', value: '14', detail: 'Leadership & teaching citations' },
  ],
};

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'ms-1',
    period: '2021 – Present',
    role: 'Principal & Senior Professor of Physical Sciences',
    institution: 'Kanya Vidyalaya, Pune',
    description:
      'Direct overall academic strategy, faculty development, accreditation readiness, and institutional governance while continuing to teach senior Physics and mentor student researchers.',
  },
  {
    id: 'ms-2',
    period: '2015 – 2021',
    role: 'Vice Principal & Head of Physical Sciences',
    institution: 'Kanya Vidyalaya, Pune',
    description:
      'Modernized optical and chemistry laboratories, introduced structured faculty peer reviews, and guided Grade 10 & 12 board distinction rates above 98%.',
  },
  {
    id: 'ms-3',
    period: '2010 – 2015',
    role: 'Senior Professor & Laboratory Coordinator',
    institution: 'Kanya Vidyalaya, Pune',
    description:
      'Designed foundational experiments in mechanics, optics, and quantitative reasoning while establishing the annual inter-school science colloquium.',
  },
  {
    id: 'ms-4',
    period: '2008 – 2010',
    role: 'M.Sc. Physics & B.Ed. (First Class with Distinction)',
    institution: 'Savitribai Phule Pune University',
    description:
      'Specialized in optics and academic administration, completing thesis research on hands-on demonstration frameworks for girls’ educational institutions.',
  },
];

export const SCHOOL_RESPONSIBILITIES: { title: string; detail: string }[] = [
  {
    title: 'Institutional Governance & Strategy',
    detail: 'Chairs Academic Council reviews, annual budget priorities, and long-range quality benchmarks.',
  },
  {
    title: 'Faculty Mentorship & NEP Alignment',
    detail: 'Leads competency-based curriculum workshops and semester evaluation rubrics for 42 educators.',
  },
  {
    title: 'Research & Laboratory Modernization',
    detail: 'Oversees science laboratories, library archives, and student innovation partnerships.',
  },
  {
    title: 'Alumnae & Community Relations',
    detail: 'Guides parent-institute dialogues, scholarship endowments, and the Girls in STEM leadership circle.',
  },
];

export const EDUCATION_CREDENTIALS: {
  degree: string;
  institution: string;
  year: string;
  distinction: string;
}[] = [
  {
    degree: 'Executive Certificate in Institutional Leadership',
    institution: 'State Academic Administration Forum, Pune',
    year: '2020',
    distinction: 'Cohort Distinction',
  },
  {
    degree: 'Maharashtra SET — Physical Sciences',
    institution: 'Savitribai Phule Pune University',
    year: '2011',
    distinction: 'Qualified',
  },
  {
    degree: 'M.Sc. Physics & B.Ed.',
    institution: 'Savitribai Phule Pune University',
    year: '2010',
    distinction: 'First Class with Distinction',
  },
  {
    degree: 'B.Sc. Physics (Honors)',
    institution: 'Fergusson College, Pune',
    year: '2008',
    distinction: 'University Merit Scholar',
  },
];

export const LEADERSHIP_PILLARS: {
  numeral: string;
  title: string;
  summary: string;
  accent: 'navy' | 'teal' | 'burgundy';
}[] = [
  {
    numeral: 'I',
    title: 'Academic Rigor',
    summary:
      'Disciplined conceptual grounding in sciences, mathematics, and reading habits that prepares every scholar for university inquiry.',
    accent: 'navy',
  },
  {
    numeral: 'II',
    title: 'Faculty Empowerment',
    summary:
      'Transparent peer mentoring, shared lesson banks, and ongoing pedagogy seminars so teachers spend more energy on mentorship.',
    accent: 'teal',
  },
  {
    numeral: 'III',
    title: 'Ethical Stewardship',
    summary:
      'Calm governance rooted in fairness, parent partnership, inclusive scholarships, and accountability across every department.',
    accent: 'burgundy',
  },
];

export const ADVISORY_COMMITTEES: {
  body: string;
  role: string;
  tenure: string;
}[] = [
  {
    body: 'Kanya Vidyalaya Academic Council',
    role: 'Chairperson',
    tenure: '2021 – Present',
  },
  {
    body: 'Internal Quality Assurance Cell (IQAC)',
    role: 'Executive Director',
    tenure: '2020 – Present',
  },
  {
    body: 'Pune District Science Moderation Panel',
    role: 'Senior External Reviewer',
    tenure: '2019 – Present',
  },
  {
    body: 'Girls in STEM Endowment & Scholarship Trust',
    role: 'Founding Convener',
    tenure: '2018 – Present',
  },
  {
    body: 'Laboratory Safety & Modernization Board',
    role: 'Faculty Lead',
    tenure: '2015 – Present',
  },
];

export const PROFILE_FOCUS_DETAILS = {
  focusAreas: [
    'Optics & Low-Cost Experimental Pedagogy',
    'Competency-Based Assessment Rubrics',
    'Institutional Accreditation & Governance',
    'Girls in STEM Mentorship Pathways',
    'Faculty Development & Peer Observation',
    'Alumnae Scholarships & Community Outreach',
  ],
  languages: ['English', 'Marathi', 'Hindi'],
  officeMotto: 'Clarity in thought, steadiness in leadership, warmth in mentorship.',
};

export const SCHOOL_COURSES: SchoolCourse[] = [
  {
    id: 'sci-10a',
    code: 'PHY-10A',
    grade: 'Grade 10',
    title: 'Optics, Electricity & Board Physics',
    stream: 'Science',
    schedule: 'Mon, Wed, Fri · 9:00 AM',
    room: 'Room 208',
    studentsCount: 42,
    passRate: '99.2%',
    overview:
      'Core secondary physics focusing on lens ray diagrams, Ohm’s law circuits, magnetic effects of current, and structured board exam problem solving.',
    syllabusTopics: [
      'Reflection, Refraction & Spherical Lens Formulae',
      'Human Eye & Optical Instruments',
      'Electric Current, Series-Parallel Circuits & Power',
      'Magnetic Fields & Electromagnetic Induction',
    ],
    outcomes: [
      'Draw accurate scaled ray diagrams under timed exam conditions.',
      'Assemble and measure simple resistor networks safely in the lab.',
      'Verify physical laws with clear uncertainty tables and conclusions.',
    ],
  },
  {
    id: 'math-09',
    code: 'MAT-09B',
    grade: 'Grade 9',
    title: 'Euclidean Geometry & Algebra Foundations',
    stream: 'Mathematics',
    schedule: 'Tue, Thu, Sat · 10:15 AM',
    room: 'Room 204',
    studentsCount: 38,
    passRate: '97.8%',
    overview:
      'Builds deductive reasoning through triangle congruence proofs, circle theorems, linear equations, and coordinate plotting.',
    syllabusTopics: [
      'Polynomials & Algebraic Identities',
      'Linear Equations in Two Variables',
      'Triangle Congruence & Circle Chords',
      'Surface Areas, Volumes & Statistics',
    ],
    outcomes: [
      'Write logical multi-step geometric proofs without skipping justifications.',
      'Translate word problems cleanly into algebraic systems.',
    ],
  },
  {
    id: 'chem-10',
    code: 'CHM-10A',
    grade: 'Grade 10',
    title: 'Chemical Reactions & Periodic Trends',
    stream: 'Science',
    schedule: 'Tue, Thu · 11:30 AM',
    room: 'Lab Wing 1',
    studentsCount: 42,
    passRate: '98.5%',
    overview:
      'Balances theoretical stoichiometry with guided bench observations of acids, bases, salts, metals, and carbon compounds.',
    syllabusTopics: [
      'Balancing Chemical Equations & Reaction Types',
      'Acids, Bases, pH Indicators & Neutralization',
      'Properties of Metals, Non-Metals & Corrosion',
      'Introduction to Homologous Carbon Series',
    ],
    outcomes: [
      'Classify everyday chemical reactions and predict products accurately.',
      'Handle titration glassware safely with written observation logs.',
    ],
  },
  {
    id: 'lab-12',
    code: 'LAB-12P',
    grade: 'Grade 12',
    title: 'Senior Practical Physics Laboratory',
    stream: 'Lab & Mentoring',
    schedule: 'Wed, Fri · 1:15 PM',
    room: 'Physics Lab B',
    studentsCount: 28,
    passRate: '100%',
    overview:
      'Hands-on practical preparation covering focal length measurement, Wheatstone bridge calibration, diode characteristics, and oral viva readiness.',
    syllabusTopics: [
      'Optical Bench Focal Length & Prism Deviation',
      'Meter Bridge & Potentiometer Resistance Trials',
      'Semiconductor Diode I–V Characteristics',
      'Structured Viva Voce & Error Analysis',
    ],
    outcomes: [
      'Record primary readings cleanly with proper significant figures.',
      'Plot accurate linear graphs and compute slopes independently.',
    ],
  },
  {
    id: 'stem-08',
    code: 'MEN-08C',
    grade: 'Grade 8',
    title: 'Science Inquiry & Olympiad Mentoring',
    stream: 'Lab & Mentoring',
    schedule: 'Saturday · 11:45 AM',
    room: 'Reading Hall',
    studentsCount: 32,
    passRate: '96.9%',
    overview:
      'Encourages younger students to test hypotheses, build low-cost demonstration models, and read scientific biographies.',
    syllabusTopics: [
      'Scientific Method & Fair Testing',
      'Microscopy & Slide Sketching',
      'Mental Math & Spatial Puzzles',
      'Exhibition Poster & Oral Presentation Craft',
    ],
    outcomes: [
      'Formulate testable questions from daily school observations.',
      'Present a team model clearly to judges and visiting parents.',
    ],
  },
];

export const SCHOOL_HONORS: SchoolHonor[] = [
  {
    id: 'hon-1',
    title: 'District Best Science Teacher Award',
    category: 'Award',
    year: '2025',
    issuer: 'Pune District Education Board',
    highlight: 'Top Educator Citation',
    summary:
      'Awarded for sustained board results, clear chalkboard pedagogy, and mentoring student teams to state-level science exhibition recognition.',
    citation:
      'Presented to Prof. Ananya Deshmukh of Kanya Vidyalaya School for sixteen years of exemplary service in secondary science instruction and laboratory leadership.',
  },
  {
    id: 'hon-2',
    title: '100% Distinction Practical Cohort',
    category: 'Student Excellence',
    year: '2025',
    issuer: 'Kanya Vidyalaya Academic Council',
    highlight: '28 of 28 Students',
    summary:
      'Every senior physics practical candidate achieved distinction grading in external board evaluations during the 2024–25 academic session.',
    citation:
      'Recognizes disciplined weekly lab rehearsals, accurate observation journals, and thorough oral viva coaching across Grade 12 Physics Lab B.',
  },
  {
    id: 'hon-3',
    title: 'Low-Cost Optics Kit Workbook',
    category: 'Publication',
    year: '2024',
    issuer: 'State Curriculum Workshop Series',
    highlight: 'Adopted by 14 Schools',
    summary:
      'Authored a practical 64-page classroom manual helping secondary schools demonstrate refraction and focal lengths with affordable bench supplies.',
    citation:
      'Published as part of the open educator compendium for secondary girls’ schools across western Maharashtra.',
  },
  {
    id: 'hon-4',
    title: 'National NEP Pedagogy Workshop Lead',
    category: 'Workshop',
    year: '2024',
    issuer: 'Regional Teachers Training Institute',
    highlight: '110+ Educators Trained',
    summary:
      'Facilitated two-day faculty sessions on competency-based science assessment, rubric clarity, and anxiety-free revision clinics.',
    citation:
      'Commended for practical classroom demonstrations immediately transferable to Grade 8–10 mixed-ability cohorts.',
  },
  {
    id: 'hon-5',
    title: 'Girls in STEM School Initiative Citation',
    category: 'Award',
    year: '2023',
    issuer: 'Kanya Vidyalaya Trust',
    highlight: '5-Year Program',
    summary:
      'Founded the alumnae mentoring circle that has supported over 180 graduating students entering engineering, medicine, and pure sciences.',
    citation:
      'Honors long-term dedication to expanding scientific confidence and higher-education awareness among young women.',
  },
  {
    id: 'hon-6',
    title: 'State Science Fair Gold Guidance Certificate',
    category: 'Student Excellence',
    year: '2022',
    issuer: 'Maharashtra School Science Forum',
    highlight: '1st Place · Solar Still',
    summary:
      'Mentored a three-student Grade 9 team whose solar water purification model earned first place at the regional exhibition.',
    citation:
      'Awarded to faculty mentor Prof. Ananya Deshmukh for guiding experimental rigor and transparent prototype testing.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Heritage Garden Veranda',
    category: 'Campus',
    date: 'February 2026',
    location: 'Main Academic Wing',
    imageUrl: '/src/assets/images/kv_campus_garden_1798359361982.jpg',
    alt: 'Sunlit sandstone veranda and shaded garden walkway at Kanya Vidyalaya School',
    caption:
      'Morning light along the flagstone walkway connecting the science classrooms and central reading hall.',
  },
  {
    id: 'gal-2',
    title: 'Physics & Chemistry Bench',
    category: 'Laboratory',
    date: 'January 2026',
    location: 'Science Lab Wing 1',
    imageUrl: '/src/assets/images/kv_science_lab_1798359337138.jpg',
    alt: 'Brass optical microscope, glass volumetric flasks, and open physics notebook on a sunlit school lab bench',
    caption:
      'Preparation setup for Grade 10 optics demonstrations and volumetric acid-base observations.',
  },
  {
    id: 'gal-3',
    title: 'Optics & Geometry Classroom',
    category: 'Classroom',
    date: 'November 2025',
    location: 'Room 208',
    imageUrl: '/src/assets/images/kv_classroom_seminar_1798359337559.jpg',
    alt: 'Sunlit school classroom with wooden desks and slate chalkboard showing triangles and concave/convex lens diagrams',
    caption:
      'Afternoon study room ready for Grade 10 ray tracing proofs and circle theorem practice.',
  },
  {
    id: 'gal-4',
    title: 'School Reading Hall',
    category: 'Library',
    date: 'October 2025',
    location: 'Central Library',
    imageUrl: '/src/assets/images/kv_school_library_1798359339144.jpg',
    alt: 'Quiet school library reading hall with teak bookshelves, brass reading lamps, and a student reading at a long wooden table',
    caption:
      'Quiet reading hours where senior students consult reference volumes and Olympiad journals.',
  },
  {
    id: 'gal-5',
    title: 'Faculty Veranda Portrait',
    category: 'Faculty',
    date: 'March 2026',
    location: 'East Colonnade',
    imageUrl: '/src/assets/images/kv_professor_portrait_1798359336162.jpg',
    alt: 'Portrait of Prof. Ananya Deshmukh wearing an indigo-navy handloom saree inside the heritage veranda',
    caption:
      'Portrait photographed outside Room 208 between morning Grade 10 physics sessions.',
  },
];

export const INITIAL_CUSTOM_SUBPARTS: CustomSubpart[] = [
  {
    id: 'student-projects',
    title: 'Student Projects',
    category: 'Student Projects',
    year: '2025-26',
    summary:
      'Selected science fair models and independent investigations completed by Kanya Vidyalaya School students under faculty guidance.',
    entries: [
      {
        id: 'sp-1',
        heading: 'Low-Cost Solar Water Purifier',
        meta: 'Grade 9 Team · Regional Exhibition',
        detail:
          'Tested evaporation rates across tilted glass covers and recorded daily purified yield over two weeks.',
      },
      {
        id: 'sp-2',
        heading: 'Classroom Noise & Acoustics Study',
        meta: 'Grade 10 Group · School Science Day',
        detail:
          'Measured reverberation differences across curtained and bare rooms using simple smartphone decibel logs.',
      },
    ],
    createdAt: '2026-01-15T09:00:00.000Z',
  },
];
