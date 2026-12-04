// Single source of truth for the site's content.
// Everything here comes from Rahul's resume. Do not add metrics that aren't on it.

export type Level = 'work' | 'learning';

export interface StackLayer {
  name: string;
  /** What this layer does, in plain words. */
  role: string;
  level: Level;
  skills: string[];
}

export interface Project {
  name: string;
  summary: string;
  stack: string[];
  status: 'live' | 'building';
  repoUrl?: string;
  liveUrl?: string;
}

export const PROFILE = {
  name: 'Rahul Maheshwad',
  title: 'Software Engineer',
  company: 'Zebra Technologies',
  intro:
    'I build Angular apps for retail planning at Zebra Technologies, and I’m growing into full-stack development with Node.js, Express and SQL.',
  location: 'Bengaluru, India',
  email: 'rahulmaheshwad021@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rahul-maheshwad-7a0393208',
  github: 'https://github.com/RahulM021',
} as const;

/** Skills drawn as the layers of a full stack, top to bottom. */
export const STACK: StackLayer[] = [
  {
    name: 'Frontend',
    role: 'What users see and click',
    level: 'work',
    skills: ['Angular', 'TypeScript', 'RxJS', 'ag-Grid', 'Reactive Forms', 'JavaScript', 'HTML5', 'SCSS'],
  },
  {
    name: 'API',
    role: 'Business logic and endpoints',
    level: 'learning',
    skills: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    name: 'Database',
    role: 'Where the data lives',
    level: 'learning',
    skills: ['SQL', 'PostgreSQL', 'NoSQL databases'],
  },
  {
    name: 'Quality and delivery',
    role: 'Testing, shipping, teamwork',
    level: 'work',
    skills: ['Jest', 'Git', 'GitHub Actions', 'Jira', 'Docker basics', 'Kubernetes basics'],
  },
];

export const EXPERIENCE = {
  role: 'Software Engineer',
  company: 'Zebra Technologies',
  period: 'July 2024 to now',
  summary:
    'Angular and TypeScript features with ag-Grid tables and RxJS data flows for retail products used by brands like Walgreens, J.Crew and Michael Kors.',
  products: ['Demand Analysis', 'Next Gen Lifecycle Pricing', 'Allocation'],
};

export const EDUCATION = {
  school: 'R.V. College of Engineering, Bengaluru',
  degree: 'B.E. in Computer Science and Engineering',
  period: '2020 to 2024',
  grade: 'CGPA 8.7',
};

/** Add each full-stack project here as it ships. */
export const PROJECTS: Project[] = [
  {
    name: 'Portfolio',
    summary:
      'This site. Standalone Angular components, signals and unit tests, with all content kept in one typed data file.',
    stack: ['Angular', 'TypeScript', 'SCSS', 'Vitest'],
    status: 'live',
    repoUrl: 'https://github.com/RahulM021/rahul-portfolio',
  },
  {
    name: 'Bilkul: GST billing',
    summary:
      'GST billing for small Indian businesses. CGST, SGST and IGST worked out automatically, UPI payment QR codes, PDF invoices and GST reports. Installable, offline-first, and all data stays on the device.',
    stack: ['JavaScript', 'IndexedDB', 'PWA', 'PDF generation'],
    status: 'live',
    liveUrl: 'https://bilkul-five.vercel.app',
  },
  {
    name: 'Kharcha: expense tracker',
    summary:
      'A local-first expense tracker with monthly insights, categories, undoable edits, and PDF and CSV statements. Works offline, installs on phone and desktop, with no sign-up.',
    stack: ['React', 'TypeScript', 'Vite', 'IndexedDB', 'PWA'],
    status: 'live',
    liveUrl: 'https://kharcha-lemon-nine.vercel.app',
  },
  {
    name: 'LeetCode practice',
    summary: 'My solutions to data structures and algorithms problems, kept as regular practice.',
    stack: ['Problem solving'],
    status: 'live',
    repoUrl: 'https://github.com/RahulM021/leetcode',
  },
  {
    name: 'Full-stack project',
    summary:
      'An Angular app backed by its own Node.js and Express API and a database. Code and a live demo will be linked here when it ships.',
    stack: ['Angular', 'Node.js', 'Express', 'SQL'],
    status: 'building',
  },
];
