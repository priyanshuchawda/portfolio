import { siteConfig } from '@/lib/site';

export const pageMetadata = {
  home: {
    title: 'Priyanshu Chawda — Computer Engineering student & builder',
    description: siteConfig.description,
    path: '/',
  },
  about: {
    title: 'About Priyanshu Chawda',
    description:
      'Meet Priyanshu Chawda, a Computer Engineering student in Pune interested in native systems, Android, developer tools and machine learning.',
    path: '/about',
  },
  projects: {
    title: 'Projects by Priyanshu Chawda',
    description:
      'Explore selected engineering projects by Priyanshu Chawda, spanning native Windows software, Android, developer tools and API infrastructure.',
    path: '/projects',
  },
  services: {
    title: 'AI Engineering Work | Priyanshu Chawda',
    description:
      'AI engineering collaboration areas including MCP server development, LLM workflows, Gemini integrations, and full-stack AI application work by Priyanshu Chawda.',
    path: '/services',
  },
  writing: {
    title: 'Notes | Priyanshu Chawda',
    description:
      'Technical writing on AI workflows, MCP servers, LLMs, Gemini AI, and developer automation from Priyanshu Chawda.',
    path: '/writing',
  },
  achievements: {
    title: 'Achievements | Priyanshu Chawda',
    description:
      'Achievements by Priyanshu Chawda across projects, LeetCode, AI hackathons, frontend challenges, Google UX research, and open source practice.',
    path: '/achievements',
  },
  contact: {
    title: 'Contact Priyanshu Chawda',
    description:
      'Contact Priyanshu Chawda for AI engineering, MCP tooling, developer automation, and full-stack AI collaboration.',
    path: '/contact',
  },
  lab: {
    title: 'Lab | Priyanshu Chawda',
    description:
      'Small engineering experiments in embedded systems, robotics simulation and coding-model evaluation, with validation limits stated.',
    path: '/lab',
  },
  now: {
    title: 'Now | Priyanshu Chawda',
    description:
      'A snapshot of what Priyanshu Chawda is focused on learning and building.',
    path: '/now',
  },
  resume: {
    title: 'Résumé | Priyanshu Chawda',
    description:
      'A concise summary of education, selected engineering work and technical areas.',
    path: '/resume',
  },
} as const;
