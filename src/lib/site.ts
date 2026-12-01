export const siteConfig = {
  name: 'Priyanshu Chawda',
  shortName: 'Priyanshu',
  url: 'https://priyanshuworks.tech',
  locale: 'en_US',
  language: 'en-US',
  title: 'Priyanshu Chawda — Native systems & applied AI',
  description:
    'Native systems, on-device AI and performance engineering. I build software and study how it behaves on real hardware.',
  shortDescription:
    'Native software, on-device AI and performance-focused applications.',
  email: 'hellopriyanshu4@gmail.com',
  twitterHandle: '@priyanshuchawda',
  twitter: 'https://x.com/priyanshuchawda',
  github: 'https://github.com/priyanshuchawda',
  linkedin: 'https://www.linkedin.com/in/priyanshuchawda',
  profileImage: 'https://avatars.githubusercontent.com/u/86182776?v=4',
  lastUpdated: '2026-12-01',
  knowsAbout: [
    'Computer Engineering',
    'Native software engineering',
    'Performance engineering',
    'Windows application development',
    'Android development',
    'Android widgets',
    'Android camera APIs',
    'Machine learning evaluation',
    'Local inference',
    'GPU programming and acceleration',
    'Developer tools',
    'Embedded systems',
    'Mathematics',
    'Next.js',
    'TypeScript',
    'C++',
    'Kotlin',
  ],
} as const;

export const sameAsLinks = [
  siteConfig.github,
  siteConfig.linkedin,
  siteConfig.twitter,
] as const;
