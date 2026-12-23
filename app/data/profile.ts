export type VibeId = 'sunshine' | 'matcha' | 'electric' | 'night';

export type VibeOption = {
  id: VibeId;
  label: string;
  swatch: string;
};

export const VIBES: VibeOption[] = [
  { id: 'sunshine', label: 'Sunshine', swatch: '#FFD23F' },
  { id: 'matcha', label: 'Matcha', swatch: '#86EFAC' },
  { id: 'electric', label: 'Electric', swatch: '#C4B5FD' },
  { id: 'night', label: 'Night', swatch: '#1B1B24' },
];

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  metrics: string[];
  tags: string[];
  accentVar: string;
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'vivere',
    company: 'Vivere',
    role: 'Forward Deployed Engineer',
    period: 'Jun 2026 — Present',
    location: 'San Francisco, CA',
    summary:
      'Building purpose-built technology and intelligent automation for specialty insurance underwriting workflows.',
    highlights: [
      'Partnering directly with underwriters and domain experts to turn messy operational workflows into fast, reliable software.',
      'Shipping full-stack product features with tight feedback loops from prototype to production.',
    ],
    metrics: ['Current Role', 'San Francisco'],
    tags: ['Python', 'TypeScript', 'React', 'Full-Stack', 'Automation'],
    accentVar: 'var(--accent)',
  },
  {
    id: 'jane',
    company: 'Jane Technologies',
    role: 'Senior Software Engineer',
    period: 'Feb 2023 — Jun 2026',
    location: 'Santa Cruz, CA',
    summary:
      'Led SDK architecture, API contracts, mobile apps, and in-store retail experiences across North America’s largest cannabis commerce network.',
    highlights: [
      'Designed and shipped a personalized menu content SDK across Jane’s e-commerce platforms, driving a 50% increase in ad revenue.',
      'Centralized API contracts with OpenAPI schemas as the single source of truth across Go services and TypeScript SDKs.',
      'Built an in-store dispensary kiosk app (-10% checkout time, +15% checkouts) and maintained Jane’s native iOS app (4.8★ App Store).',
      'Onboarded external retailers to integrate real-time, inventory-aware recommendations directly on their own storefronts.',
    ],
    metrics: [
      '+50% Ad Revenue',
      '4.8★ iOS App',
      '+15% Checkouts',
      '-10% Checkout Time',
    ],
    tags: ['TypeScript', 'Go', 'OpenAPI', 'iOS', 'SDK Design', 'CI/CD'],
    accentVar: 'var(--accent-3)',
  },
  {
    id: 'carbon-five',
    company: 'Carbon Five',
    role: 'Software Engineer',
    period: 'Jan 2021 — Jan 2023',
    location: 'San Francisco, CA',
    summary:
      'Consulted with startups and enterprise teams to ship full-stack web products, design systems, and collaborative engineering practices.',
    highlights: [
      'Collaborated tightly with designers and product managers across disciplines from discovery through launch.',
      'Built reusable component libraries, design systems, and full-stack applications across multiple stacks.',
      'Started as a Summer 2020 intern before joining full-time after graduating from UC Santa Cruz.',
    ],
    metrics: ['2 Years', 'Cross-Functional Product Teams'],
    tags: ['React', 'TypeScript', 'Design Systems', 'Full-Stack'],
    accentVar: 'var(--accent-2)',
  },
  {
    id: 'cruzhacks',
    company: 'CruzHacks & Community',
    role: 'Director of Engineering & Mentor',
    period: '2019 — 2021',
    location: 'UC Santa Cruz & Bay Area',
    summary:
      'Led student engineering teams, mentored first-gen students, and shipped software for campus and community organizations.',
    highlights: [
      'Directed engineering for CruzHacks (UC Santa Cruz’s flagship hackathon), building React + PostgreSQL web apps used by 600+ student hackers.',
      'Completed the Code2040 Fellowship supporting Black and Latinx technologists.',
      'Taught web development, pre-calculus, and calculus to high school students as Teaching Lead & Director of Engineering at Next Generation Scholars.',
    ],
    metrics: ['600+ Hackers', 'Code2040 Fellow', 'UCSC CS'],
    tags: ['React', 'PostgreSQL', 'Leadership', 'Mentorship'],
    accentVar: 'var(--accent)',
  },
];

export type StickerItem = {
  id: string;
  label: string;
  color: string;
  rotate: number;
  x: number;
  y: number;
};

export const INITIAL_STICKERS: StickerItem[] = [
  { id: 'ts', label: 'TypeScript', color: '#93C5FD', rotate: -5, x: 10, y: 14 },
  {
    id: 'react',
    label: 'React + Motion',
    color: '#FFD23F',
    rotate: 4,
    x: 118,
    y: 16,
  },
  {
    id: 'go',
    label: 'Go & OpenAPI',
    color: '#86EFAC',
    rotate: -3,
    x: 10,
    y: 74,
  },
  { id: 'bay', label: 'Bay Area', color: '#FDA4AF', rotate: 5, x: 142, y: 78 },
  {
    id: 'ucsc',
    label: 'UCSC Slug',
    color: '#FDE047',
    rotate: -4,
    x: 10,
    y: 136,
  },
  {
    id: 'firstgen',
    label: 'First-Gen Eng',
    color: '#C4B5FD',
    rotate: 3,
    x: 122,
    y: 140,
  },
  {
    id: 'craft',
    label: 'Tactile UI',
    color: '#67E8F9',
    rotate: -3,
    x: 72,
    y: 198,
  },
];

export const STACK_ITEMS = [
  { id: 'ts', name: 'TypeScript', tone: '#93C5FD' },
  { id: 'python', name: 'Python', tone: '#FDE68A' },
  { id: 'react', name: 'React', tone: '#67E8F9' },
  { id: 'next', name: 'Next.js', tone: '#FFD23F' },
  { id: 'motion', name: 'Motion', tone: '#FDA4AF' },
  { id: 'tailwind', name: 'Tailwind', tone: '#86EFAC' },
  { id: 'go', name: 'Go', tone: '#C4B5FD' },
  { id: 'openapi', name: 'OpenAPI', tone: '#FDBA74' },
  { id: 'postgres', name: 'PostgreSQL', tone: '#FDE047' },
];

export const SOCIAL_LINKS = {
  github: 'https://github.com/ilopezro',
  linkedin: 'https://www.linkedin.com/in/ilopezro',
};
