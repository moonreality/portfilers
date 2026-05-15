// ─────────────────────────────────────────────────────────────────────────────
//  PORTFOLIO CONFIGURATION
//  Edit this file to customize your portfolio.
// ─────────────────────────────────────────────────────────────────────────────

export const PORTFOLIO = {
  // ── Identity ──────────────────────────────────────────
  name: 'Tayyab',
  title: 'Full-Stack Developer',
  taglines: [
    'Building digital experiences that matter.',
    'Turning ideas into elegant code.',
    'Crafting the future, one commit at a time.',
  ],
  bio: `I'm a passionate full-stack developer with 5+ years of experience crafting
modern web applications. I specialize in React, Node.js, and cloud architecture —
with a sharp eye for design and developer experience.

When I'm not shipping features, I explore systems programming in Rust, contribute
to open-source, and document what I learn through writing.`,

  // ── Social ────────────────────────────────────────────
  github:   'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter:  'https://twitter.com',
  email:    'detmoon@gmail.com',
  // ── Profile image ─────────────────────────────────────
  // Leave empty string '' to show animated placeholder instead
  // profileImage: 'http://localhost:5173/src/Resources/Dev%20Pics/1Tayyab.jpeg',
  profileImage: '',

  // ── Skills ────────────────────────────────────────────
  skills: {
    languages: [
      { name: 'JavaScript', level: 80 },
      // { name: 'TypeScript', level: 90 },
      { name: 'Python',     level: 60 },
      // { name: 'Rust',       level: 60 },
      // { name: 'Go',         level: 55 },
    ],
    frameworks: [
      { name: 'React',    level: 40 },
      // { name: 'Next.js',  level: 88 },
      { name: 'Node.js',  level: 60 },
      { name: 'Express',  level: 70 },
      // { name: 'FastAPI',  level: 70 },
      // { name: 'Three.js', level: 65 },
    ],
    tools: [
      { name: 'MongoDB',    level: 60 },
      // { name: 'PostgreSQL', level: 80 },
      // { name: 'Redis',      level: 72 },
      // { name: 'Docker',     level: 78 },
      // { name: 'AWS',        level: 70 },
      // { name: 'Git',        level: 95 },
    ],
  },

  // ── Experience / Timeline ─────────────────────────────
  timeline: [
    { year: '2024', title: 'Senior Full-Stack Developer', org: 'TechCorp Inc.', type: 'work' },
    { year: '2023', title: 'Open-Source Contributor', org: 'React Ecosystem', type: 'project' },
    { year: '2022', title: 'B.Sc Computer Science', org: 'MIT', type: 'education' },
    { year: '2021', title: 'Frontend Developer', org: 'StartupXYZ', type: 'work' },
    { year: '2019', title: 'First Line of Code', org: 'Self-taught', type: 'milestone' },
  ],
};

// API base URL — Vite proxy handles /api → localhost:5000 in development
export const API_URL = import.meta.env.VITE_API_URL || '';
