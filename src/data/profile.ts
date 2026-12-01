import { siteConfig } from '@/lib/site';

export const profile = {
  name: siteConfig.name,
  role: 'Computer Engineering student',
  location: 'Pune, India',
  education:
    'B.Tech in Computer Engineering at PES Modern College of Engineering, expected 2028',
  educationDetails: {
    institution: 'PES Modern College of Engineering',
    degree: 'B.Tech in Computer Engineering',
    dates: '2024–2028',
    location: 'Pune, India',
  },
  headline: 'Native systems · On-device AI · Performance engineering',
  philosophy: 'Build. Measure. Improve.',
  intro:
    'I’m a Computer Engineering student at PES Modern College of Engineering in Pune. I build native Windows software and Android apps, and explore on-device AI.',
  trackRecordLine:
    'Selected project evidence, release notes and reported test results are linked to their sources throughout this site.',
  bio: 'Priyanshu Chawda is pursuing a B.Tech in Computer Engineering at PES Modern College of Engineering in Pune, with expected graduation in 2028. He builds native Windows software and Android applications and explores on-device AI, developer infrastructure and hardware-aware performance.',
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
  technicalSkills: [
    {
      title: 'Systems and native software',
      technologies: [
        'C++20',
        'Windows APIs',
        'Direct3D 11',
        'Media Foundation',
        'Concurrency',
      ],
      projects: [
        { label: 'ScreenRecorder', href: '/projects/screen-recorder' },
      ],
    },
    {
      title: 'Android development',
      technologies: [
        'Kotlin',
        'Android SDK',
        'Jetpack Glance',
        'Camera2',
        'Jetpack Compose',
      ],
      projects: [
        { label: 'Nimbule', href: '/projects/nimbule' },
        { label: 'VeloxCamera', href: '/projects/velox-camera' },
        { label: 'GemmaControl', href: '/projects/gemma-control' },
      ],
    },
    {
      title: 'Applied AI',
      technologies: [
        'FunctionGemma',
        'LiteRT-LM',
        'On-device inference',
        'Model evaluation',
      ],
      projects: [{ label: 'GemmaControl', href: '/projects/gemma-control' }],
    },
    {
      title: 'Web and API infrastructure',
      technologies: ['TypeScript', 'React', 'Next.js', 'MCP', 'OAuth PKCE'],
      projects: [
        { label: 'Portfolio', href: '/projects/portfolio' },
        {
          label: 'Google Health MCP',
          href: '/projects/google-health-mcp',
        },
      ],
    },
  ],
  links: {
    github: siteConfig.github,
    linkedin: siteConfig.linkedin,
    email: siteConfig.email,
  },
} as const;

export type TimelineItem = (typeof profile.journey)[number];
