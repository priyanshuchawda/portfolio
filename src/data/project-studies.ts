import { z } from 'zod';

const studySchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  number: z.string().regex(/^\d{2}$/),
  name: z.string().min(2),
  field: z.string().min(3),
  title: z.string().min(10),
  summary: z.string().min(30),
  question: z.string().min(20),
  approach: z.array(z.string().min(10)).min(2),
  evidence: z.string().min(20),
  evidenceHighlight: z.string().min(20).optional(),
  limitation: z.string().min(20),
  technologies: z.array(z.string().min(1)).min(2),
  href: z.string().url().optional(),
  websiteUrl: z.string().url().optional(),
  releaseUrl: z.string().url().optional(),
  status: z.string().min(3),
  futureDirection: z.array(z.string().min(5)).optional(),
  sections: z
    .object({
      questionLabel: z.string().min(3),
      questionHeading: z.string().min(8),
      approachLabel: z.string().min(3),
      approachHeading: z.string().min(8),
      evidenceLabel: z.string().min(3),
      evidenceHeading: z.string().min(8),
      limitsLabel: z.string().min(3),
      limitsHeading: z.string().min(8),
      futureLabel: z.string().min(3),
      futureHeading: z.string().min(8),
    })
    .optional(),
  artwork: z.enum([
    'recorder',
    'memory',
    'protocol',
    'audit',
    'environment',
    'assistant',
    'portfolio',
    'widgets',
    'camera',
    'benchmark',
  ]),
  image: z
    .object({
      src: z.string(),
      alt: z.string(),
      caption: z.string(),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
    })
    .optional(),
});

export type PortfolioStudy = z.infer<typeof studySchema>;

export const projectStudies = z.array(studySchema).parse([
  {
    slug: 'screen-recorder',
    number: '01',
    name: 'ScreenRecorder',
    field: 'Native systems · Windows · C++20',
    title: 'Capture, encode and write without losing sight of time.',
    summary:
      'A native C++20 Windows recorder using GPU-aware capture and encoding, built to study the path from captured pixels to a playable file.',
    question:
      'How do you keep a real-time capture pipeline understandable when its graphics, encoder, audio and file-writing stages run at different speeds?',
    approach: [
      'Separate capture, encoding and writing so timing and queue behavior can be inspected.',
      'Use Windows Graphics Capture and D3D11 surfaces with Media Foundation encoding and WASAPI audio.',
      'Keep per-session diagnostics and fallback behavior visible when hardware paths change.',
    ],
    evidence:
      'The repository reports 164 release tests and one five-minute 1080p60 run averaging about 39.5 FPS. Its hardware lab documents CPU, GPU, memory, timing and power instrumentation; the available traces have different scopes and are not a matched performance baseline. The repository test suite was not rerun for this portfolio.',
    evidenceHighlight:
      'The v0.3.17 release improves audio/video timestamp alignment after slow mux writes and reports all 164 CTest checks passed. The release adds no new benchmark result.',
    limitation:
      'The run does not establish sustained 60 FPS or energy efficiency. Battery-dependent motion reliability remains an open issue; broader same-controller recovery and desktop GUI validation are still required.',
    technologies: [
      'C++20',
      'Windows Graphics Capture',
      'D3D11',
      'Media Foundation',
      'WASAPI',
    ],
    href: 'https://github.com/priyanshuchawda/screen-recorder',
    websiteUrl: 'https://screenrecording.pages.dev/',
    releaseUrl:
      'https://github.com/priyanshuchawda/screen-recorder/releases/latest',
    status: 'Released · ongoing systems work',
    futureDirection: [
      'Continue validating recovery, timing and battery-dependent reliability.',
      'Keep CPU, GPU, memory, latency and power questions tied to measured workloads.',
      'Develop the separate Fedora Wayland edition independently.',
    ],
    artwork: 'recorder',
    image: {
      src: '/images/projects/screen-recorder/app-preview.webp',
      alt: 'ScreenRecorder Windows application window showing its idle recording controls.',
      caption: 'ScreenRecorder · project README capture',
      width: 932,
      height: 225,
    },
  },
  {
    slug: 'pidfactory',
    number: '02',
    name: 'PIDFactory',
    field: 'Research engineering · visual reasoning',
    title: 'Building reproducible visual reasoning evaluations.',
    summary:
      'A research project exploring how generated engineering diagrams can support repeatable visual-reasoning evaluation for vision-language models.',
    question:
      'How can a visual-reasoning task be generated with a known underlying structure so that its answer can be checked independently?',
    approach: [
      'Represent engineering diagrams as structured relationships before rendering them as images.',
      'Use the underlying structure to build questions and checkable answer rules.',
      'Treat each model evaluation as an experiment whose task set and conditions need to be stated.',
    ],
    evidence:
      'The project focuses on generating and validating visual-reasoning benchmark tasks for vision-language models. Detailed results and source materials are not linked from this public case study.',
    limitation:
      'This page describes the project at a high level. It does not claim broad model rankings or publish private benchmark artifacts.',
    technologies: ['Python', 'Graph-based generation', 'Model evaluation'],
    status: 'Research project · ongoing',
    artwork: 'benchmark',
  },
  {
    slug: 'retenqo',
    number: '10',
    name: 'Retenqo',
    field: 'Android · Local-first software',
    title: 'An Android app for capturing and finding personal notes.',
    summary:
      'Retenqo helps capture context, find it later and follow through, while keeping review and storage under the user’s control.',
    question:
      'How can a memory app help with capture and retrieval while giving the user control over what it stores?',
    approach: [
      'Use permission-scoped capture and explicit review as part of the interaction model.',
      'Keep stored information encrypted and make retrieval source-linked so context is inspectable.',
      'Treat local model inference as optional; model acquisition is an explicit network operation.',
    ],
    evidence:
      'The public v0.1.4 release documentation reports 114 JVM tests, six Android instrumentation tests and a signed upgrade check on Android 16, recorded on 25 November 2026. These checks were not rerun for this portfolio.',
    limitation:
      'The reported device check is scoped to Android 16 and does not establish broad device compatibility. Optional model downloads use the network, so “offline only” would be inaccurate.',
    technologies: ['Kotlin', 'Android', 'Room', 'SQLCipher', 'Local inference'],
    href: 'https://github.com/priyanshuchawda/retenqo',
    releaseUrl: 'https://github.com/priyanshuchawda/retenqo/releases/latest',
    status: 'Released · Android',
    artwork: 'memory',
    image: {
      src: '/images/projects/retenqo/official-artwork.png',
      alt: 'Official Retenqo brand artwork. It introduces the Android project but is not an application screenshot.',
      caption: 'Retenqo · official project artwork, not an app screen',
      width: 1200,
      height: 630,
    },
  },
  {
    slug: 'google-health-mcp',
    number: '04',
    name: 'Google Health MCP',
    field: 'API infrastructure · MCP · OAuth',
    title: 'An MCP server for Google Health API access.',
    summary:
      'An integration that connects MCP clients to OAuth-protected Google Health operations through local or Worker-based paths.',
    question:
      'How can the local and remote connection paths keep authorization clear without exposing health records?',
    approach: [
      'Separate local stdio use from an authenticated Cloudflare Worker path.',
      'Use OAuth state, nonce and PKCE handling with discovery-backed, schema-checked operations.',
      'Support MCP Apps dashboards and supported write tools behind explicit scopes and action confirmation.',
      'Keep demonstrations synthetic and never include personal health records.',
    ],
    evidence:
      'The public repository documents local stdio and authenticated Worker paths, granular permissions, discovery-backed tool operations and an optional MCP Apps dashboard that fetches data on demand.',
    limitation:
      'A public Worker deployment and a public service release were not verified. Google may grant only some requested data scopes, and available writes vary by data type.',
    technologies: ['TypeScript', 'MCP', 'OAuth PKCE', 'Cloudflare Workers'],
    href: 'https://github.com/priyanshuchawda/google-health-mcp',
    status: 'Local and authenticated Worker paths documented',
    sections: {
      questionLabel: 'The access problem',
      questionHeading: 'Give agents useful access with clear boundaries.',
      approachLabel: 'My contributions',
      approachHeading: 'Make each connection and permission explicit.',
      evidenceLabel: 'Implemented paths',
      evidenceHeading: 'Local tools and authenticated remote access.',
      limitsLabel: 'Privacy and scope',
      limitsHeading: 'Access depends on grants and supported operations.',
      futureLabel: 'Next improvements',
      futureHeading: 'Improve the synthetic dashboard and write controls.',
    },
    futureDirection: [
      'Continue improving MCP Apps and dashboard interactions with synthetic data.',
      'Keep read and write permissions explicit and health records out of portfolio demonstrations.',
    ],
    artwork: 'protocol',
  },
  {
    slug: 'codeaudit',
    number: '08',
    name: 'CodeAudit',
    field: 'Developer infrastructure · Open source',
    title: 'A read-only code review helper with explicit workspace limits.',
    summary:
      'CodeAudit exposes repository review helpers over MCP, with the goal of keeping tool access narrow and understandable.',
    question:
      'Can an assistant inspect a codebase through useful tools without receiving an unrestricted shell or broad filesystem access?',
    approach: [
      'Scope inspection to an explicit workspace root and favor read-only operations.',
      'Validate tool inputs with schemas and constrain process execution.',
      'Return heuristic findings as review leads for a person to verify.',
    ],
    evidence:
      'The public project has releases v0.1.1 through v0.1.5 and documents stdio and Streamable HTTP transports, workspace roots and constrained process execution.',
    limitation:
      'Its findings are heuristic review aids, not comprehensive security analysis or a security guarantee.',
    technologies: ['TypeScript', 'MCP', 'Zod', 'Node.js'],
    href: 'https://github.com/priyanshuchawda/codeaudit',
    status: 'Released · open source',
    artwork: 'audit',
  },
  {
    slug: 'saafsky',
    number: '09',
    name: 'SaafSky',
    field: 'Product engineering · Air quality',
    title: 'Air-quality context made easier to act on.',
    summary:
      'A bilingual product exploring location-aware air-quality context, daily guidance and indoor or commute views.',
    question:
      'How can air-quality information become understandable and useful in everyday decisions without presenting estimates as certainty?',
    approach: [
      'Organize source data into location and activity context.',
      'Present indoor, commute and daily guidance in a product-oriented interface.',
      'Keep explanations advisory and communicate that air-quality values are estimates.',
    ],
    evidence:
      'The public repository and live product document the bilingual air-quality experience and its guidance surfaces.',
    limitation:
      'AQI values are estimates; AI explanations are advisory, not medical guidance. The test and coverage totals in project documentation were not rerun here.',
    technologies: [
      'Web product',
      'Air-quality data',
      'Bilingual UX',
      'Testing',
    ],
    href: 'https://github.com/priyanshuchawda/saafsky',
    status: 'Public product',
    artwork: 'environment',
    image: {
      src: '/images/projects/saafsky/live-product.webp',
      alt: 'SaafSky live dashboard captured on 30 November 2026. It showed Delhi as the selected city and air quality unavailable at capture time.',
      caption:
        'Live SaafSky dashboard · captured 30 Nov 2026 · Delhi reading unavailable at capture time',
      width: 1200,
      height: 1350,
    },
  },
  {
    slug: 'gemma-control',
    number: '06',
    name: 'GemmaControl',
    field: 'Android · On-device proposals',
    title: 'An assistant that proposes actions and waits for a person.',
    summary:
      'An Android notification inbox experiment that uses a small local model to propose actions behind explicit user confirmation.',
    question:
      'Where should a mobile assistant stop when a model can suggest an action based on notification context?',
    approach: [
      'Treat model tool calls as proposals rather than silently executing them.',
      'Use an Android-native inbox and confirmation surfaces for user review.',
      'Keep network scope visible: obtaining model files is a network operation.',
    ],
    evidence:
      'The public repository has v1.0 and v1.1 releases and documents a Kotlin/Compose application with confirmation-gated model suggestions.',
    limitation:
      'Device validation is limited, and model downloads require network access. This project focuses on notification actions, distinct from Retenqo’s memory and follow-through workflow.',
    technologies: ['Kotlin', 'Jetpack Compose', 'Android', 'FunctionGemma'],
    href: 'https://github.com/priyanshuchawda/gemma_control',
    releaseUrl:
      'https://github.com/priyanshuchawda/gemma_control/releases/latest',
    status: 'Released · on-device AI',
    sections: {
      questionLabel: 'The action boundary',
      questionHeading: 'Let a local model suggest; keep the person in control.',
      approachLabel: 'My contributions',
      approachHeading: 'Connect notification context to confirmed actions.',
      evidenceLabel: 'Released implementation',
      evidenceHeading: 'An Android agent with a human confirmation step.',
      limitsLabel: 'Device constraints',
      limitsHeading: 'Local inference still depends on hardware and setup.',
      futureLabel: 'Next validation',
      futureHeading: 'Measure behavior across supported devices.',
    },
    futureDirection: [
      'Continue validating local model behavior and device-specific runtime limits.',
      'Keep external actions behind a visible human confirmation step.',
    ],
    artwork: 'assistant',
  },
  {
    slug: 'portfolio',
    number: '07',
    name: 'Portfolio',
    field: 'Web engineering · design systems · discoverability',
    title: 'A personal engineering site built as a product.',
    summary:
      'This portfolio brings project evidence, technical writing and personal context together in a responsive, static-first website.',
    question:
      'How can a personal engineering site make deep technical work easy to explore without turning into a generic template?',
    approach: [
      'Use Next.js App Router with server-rendered and statically generated content.',
      'Build a reusable visual system with responsive layouts, semantic HTML and light and dark themes.',
      'Keep project facts in typed content and generate page metadata and machine-readable resources from it.',
    ],
    evidence:
      'The public repository contains the Next.js application, a typed and validated project content model, generated sitemap and RSS feed, structured data, and local browser and accessibility checks.',
    limitation:
      'This site is an evolving personal project. Local build and test results do not establish production Core Web Vitals or search performance.',
    technologies: [
      'Next.js',
      'React Server Components',
      'TypeScript',
      'Tailwind CSS',
      'MDX',
      'Accessibility',
      'Technical SEO',
    ],
    href: 'https://github.com/priyanshuchawda/portfolio',
    websiteUrl: 'https://priyanshuworks.tech/',
    status: 'Active · this website',
    sections: {
      questionLabel: 'The brief',
      questionHeading: 'Make the work easy to explore and verify.',
      approachLabel: 'My contributions',
      approachHeading: 'One content source, multiple views.',
      evidenceLabel: 'Local verification',
      evidenceHeading: 'What the repository can demonstrate.',
      limitsLabel: 'Production limits',
      limitsHeading: 'What local checks cannot prove.',
      futureLabel: 'Next improvements',
      futureHeading: 'Keep refining the site with the work.',
    },
    artwork: 'portfolio',
  },
  {
    slug: 'nimbule',
    number: '03',
    name: 'Nimbule',
    field: 'Android · widgets · performance engineering',
    title: 'Resource-efficient Android home-screen widgets.',
    summary:
      'Nimbule brings weather, calendar, music, commute and contextual glance information to configurable Android home-screen widgets.',
    question:
      'How can several context-aware widgets stay useful while coordinating refreshes, rendering and background work on a phone?',
    approach: [
      'Build native widgets in Kotlin using Android and Glance surfaces.',
      'Coordinate event-driven refreshes across widget providers and shared data.',
      'Measure rendering, queueing and memory behavior with device traces instead of treating one timing as a universal benchmark.',
    ],
    evidence:
      'The public repository contains the Kotlin Android widget implementation, architecture and resource-policy documentation, and an instrumented benchmark and tracing harness. Some renderer and update timings are exploratory; the reports call out invalid spans and unfinished validation rather than treating them as device-wide results.',
    limitation:
      'The repository documents open measurement gaps, including battery-specific trials and some per-widget visible-update validation. The existing screenshots contain notification content, so they are not used here.',
    technologies: [
      'Kotlin',
      'Android Widgets',
      'Jetpack Glance',
      'Kotlin Coroutines',
      'Perfetto',
    ],
    href: 'https://github.com/priyanshuchawda/nimbule',
    status: 'Android app · active engineering and measurement',
    sections: {
      questionLabel: 'The widget problem',
      questionHeading: 'Put useful context on the home screen.',
      approachLabel: 'My contributions',
      approachHeading: 'Coordinate updates, rendering and refresh work.',
      evidenceLabel: 'Device measurements',
      evidenceHeading: 'Use traces to find the slow or uncertain parts.',
      limitsLabel: 'Open validation',
      limitsHeading: 'Battery behavior still needs controlled testing.',
      futureLabel: 'Next measurements',
      futureHeading: 'Close the per-widget and power gaps.',
    },
    futureDirection: [
      'Complete isolated per-widget refresh and visible-result checks.',
      'Measure background and battery behavior under controlled conditions.',
    ],
    artwork: 'widgets',
  },
  {
    slug: 'velox-camera',
    number: '05',
    name: 'VeloxCamera',
    field: 'Android · camera hardware research',
    title: 'Researching a camera app around the hardware APIs expose.',
    summary:
      'An experimental Android camera project grounded in a device-specific study of camera streams, image quality, responsiveness and thermal constraints.',
    question:
      'Which camera modes can a third-party app actually use on this phone, and how should a native camera experience work within those limits?',
    approach: [
      'Audit Camera2 metadata and app-visible camera IDs on the target Xiaomi device.',
      'Use CameraX for lifecycle-managed capture as the planned app direction, with Camera2 for capability research.',
      'Treat image quality, responsiveness, thermals and battery use as properties to validate on device.',
    ],
    evidence:
      'The public device audit distinguishes two app-visible cameras from internal HAL entries, documents regular output sizes and identifies 1080p30 as the stable video baseline on the tested phone and firmware.',
    limitation:
      'The repository currently contains device research and product direction rather than a camera app implementation. GPU-accelerated processing is planned, not completed; experimental high-frame-rate capture still needs app-side validation.',
    technologies: [
      'Kotlin · planned app implementation',
      'CameraX · planned capture path',
      'Camera2 capability research',
      'Android device profiling',
    ],
    href: 'https://github.com/priyanshuchawda/VeloxCamera',
    status: 'Experimental · device research',
    sections: {
      questionLabel: 'The device question',
      questionHeading: 'What can an app actually capture on this phone?',
      approachLabel: 'My contributions',
      approachHeading: 'Separate advertised hardware from app-visible APIs.',
      evidenceLabel: 'What the audit found',
      evidenceHeading: 'Start with the streams the firmware exposes.',
      limitsLabel: 'Implementation status',
      limitsHeading: 'The camera app has not been implemented yet.',
      futureLabel: 'App validation plan',
      futureHeading: 'Build a capture path, then measure it on-device.',
    },
    futureDirection: [
      'Implement and validate the CameraX preview and capture flow.',
      'Measure image quality, responsiveness and thermal behavior on the target device.',
      'Evaluate GPU processing only after a working capture path exists.',
    ],
    artwork: 'camera',
  },
]);

export const featuredStudySlugs = [
  'screen-recorder',
  'pidfactory',
  'nimbule',
] as const;

export const selectedStudySlugs = [
  'google-health-mcp',
  'codeaudit',
  'gemma-control',
  'velox-camera',
  'portfolio',
] as const;

export const featuredStudies = featuredStudySlugs.map((slug) => {
  const study = projectStudies.find((candidate) => candidate.slug === slug);
  if (!study) throw new Error(`Missing featured project content: ${slug}`);
  return study;
});

export const selectedStudies = selectedStudySlugs.map((slug) => {
  const study = projectStudies.find((candidate) => candidate.slug === slug);
  if (!study) throw new Error(`Missing selected project content: ${slug}`);
  return study;
});

export const allStudiesByPriority = [
  ...featuredStudies,
  ...selectedStudies,
  ...projectStudies.filter(
    (study) =>
      !featuredStudySlugs.includes(
        study.slug as (typeof featuredStudySlugs)[number],
      ) &&
      !selectedStudySlugs.includes(
        study.slug as (typeof selectedStudySlugs)[number],
      ),
  ),
];

// Keep the existing comprehensive résumé content intact until its replacement is supplied.
export const resumeStudies = [
  'screen-recorder',
  'portfolio',
  'nimbule',
  'google-health-mcp',
  'velox-camera',
  'gemma-control',
].map((slug) => {
  const study = projectStudies.find((candidate) => candidate.slug === slug);
  if (!study) throw new Error(`Missing résumé project content: ${slug}`);
  return study;
});

export const portfolioProjects = projectStudies.map((study) => ({
  slug: study.slug,
  number: study.number,
  name: study.name,
  field: study.field,
  description: study.summary,
  technologies: study.technologies,
  summary: study.summary,
  proof: study.evidence,
  evidenceHighlight: study.evidenceHighlight,
  evidence: study.evidence,
  href: `/projects/${study.slug}`,
  sourceUrl: study.href,
  websiteUrl: study.websiteUrl,
  status: study.status,
  linkLabel: 'Read the case study',
  artwork: study.artwork,
  image: study.image,
  releaseUrl: study.releaseUrl,
}));

export const featuredProjects = featuredStudySlugs.map((slug) => {
  const project = portfolioProjects.find(
    (candidate) => candidate.slug === slug,
  );
  if (!project) throw new Error(`Missing featured project listing: ${slug}`);
  return project;
});

export const archivedStudies = projectStudies.filter(
  (study) =>
    !featuredStudySlugs.includes(
      study.slug as (typeof featuredStudySlugs)[number],
    ) &&
    !selectedStudySlugs.includes(
      study.slug as (typeof selectedStudySlugs)[number],
    ),
);

export function getPortfolioStudy(slug: string) {
  return projectStudies.find((study) => study.slug === slug);
}
