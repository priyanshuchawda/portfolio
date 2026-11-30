export const siteConfig = {
  name: 'Priyanshu Chawda',
  shortName: 'Priyanshu',
  url: 'https://priyanshuworks.tech',
  locale: 'en_US',
  language: 'en-US',
  title: 'Priyanshu Chawda — Computer Engineering student & builder',
  description:
    'I build software and like understanding how it works — from native systems and Android apps to developer tools and machine learning evaluation.',
  shortDescription:
    'Computer Engineering student building software across native systems, Android, developer tools and machine learning.',
  jobTitle: 'Computer Engineering student',
  email: 'hellopriyanshu4@gmail.com',
  twitterHandle: '@priyanshuchawda',
  twitter: 'https://x.com/priyanshuchawda',
  github: 'https://github.com/priyanshuchawda',
  linkedin: 'https://www.linkedin.com/in/priyanshuchawda',
  profileImage: 'https://avatars.githubusercontent.com/u/86182776?v=4',
  lastUpdated: '2026-11-30',
  knowsAbout: [
    'Artificial Intelligence',
    'Machine Learning',
    'Large Language Models',
    'Agentic Systems',
    'MCP Servers',
    'LLM Orchestration',
    'LLM Workflows',
    'Gemini AI',
    'Automation Systems',
    'Full Stack Development',
    'Next.js',
    'TypeScript',
    'Python',
  ],
} as const;

export const sameAsLinks = [
  siteConfig.github,
  siteConfig.linkedin,
  siteConfig.twitter,
] as const;
