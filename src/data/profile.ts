import { siteConfig } from '@/lib/site';

export const profile = {
  name: siteConfig.name,
  role: 'Computer Engineering student',
  location: 'Pune, India',
  education: 'B.Tech Computer Engineering, expected 2028',
  headline:
    'Computer Engineering student interested in software, systems, machine learning, mathematics and hardware.',
  intro:
    'I build AI products with Next.js, TypeScript, Python, Gemini, typed APIs, evals, and deployment-focused engineering. My work focuses on turning AI demos into usable tools with clear UX, safety boundaries, and measurable behavior.',
  trackRecordLine:
    'Selected project evidence, release notes and reported test results are linked to their sources throughout this site.',
  bio: 'Priyanshu Chawda is pursuing a B.Tech in Computer Engineering, with expected graduation in 2028. He is interested in native systems, Android software, developer tools, machine learning evaluation, mathematics and hardware experiments.',
  currentFocus: [
    'Native application performance',
    'Local inference and machine learning evaluation',
    'Developer tools and protocol infrastructure',
    'Computer engineering and embedded experiments',
  ],
  nowBuilding: [
    'Building native and Android software',
    'Exploring local inference and evaluation',
    'Studying computer engineering',
    'Documenting technical experiments',
  ],
  journey: [
    {
      year: '2026',
      title: 'Exploring software and systems',
      description:
        'Learning across native applications, machine learning evaluation and computer engineering.',
      active: true,
    },
    {
      year: '2025',
      title: 'Exploring software projects',
      description:
        'Worked on software projects spanning web applications, developer tools and machine learning.',
    },
    {
      year: '2024',
      title: 'Started building applications',
      description:
        'Began learning programming and building small applications.',
    },
    {
      year: 'July 2024',
      title: 'Started exploring programming',
      description: 'Started learning to code and exploring how software works.',
    },
  ],
  capabilities: [
    {
      key: 'systems',
      title: 'Systems and native software',
      description:
        'Explores native Windows and Android applications, media pipelines and hardware-aware behavior.',
    },
    {
      key: 'evaluation',
      title: 'Machine learning evaluation',
      description:
        'Studies evaluation methods and reproducible tests for models and software systems.',
    },
    {
      key: 'tools',
      title: 'Developer Tools',
      description:
        'Builds utilities and protocol integrations with explicit boundaries and inspectable behavior.',
    },
  ],
  skillEvidence: [
    {
      title: 'Systems and native software',
      description:
        'Project evidence includes a Windows recording pipeline and Android applications; performance and compatibility claims are limited to documented runs.',
    },
    {
      title: 'Machine learning evaluation',
      description:
        'Works on evaluation and local inference experiments, with scope and sample sizes stated alongside results.',
    },
    {
      title: 'Developer Tools',
      description:
        'Builds developer utilities and protocol integrations with explicit boundaries and inspectable behavior.',
    },
    {
      title: 'Reliability Mindset',
      description:
        'I document architecture, edge cases, limitations, future improvements, and testing strategy so projects are easier to review and maintain.',
    },
  ],
  links: {
    github: siteConfig.github,
    linkedin: siteConfig.linkedin,
    email: siteConfig.email,
  },
} as const;

export type TimelineItem = (typeof profile.journey)[number];
