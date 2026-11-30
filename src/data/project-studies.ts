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
  limitation: z.string().min(20),
  technologies: z.array(z.string().min(1)).min(2),
  href: z.string().url(),
  artwork: z.enum(['memory', 'protocol', 'audit', 'environment', 'assistant']),
});

export type PortfolioStudy = z.infer<typeof studySchema>;

export const projectStudies = z.array(studySchema).parse([
  {
    slug: 'retenqo',
    number: '02',
    name: 'Retenqo',
    field: 'Android · Local-first software',
    title: 'A personal memory system with a local-first boundary.',
    summary:
      'Retenqo explores how small captured details can become useful follow-through without turning the app into a silent observer.',
    question:
      'How can a personal memory tool make capture, retrieval and action reviewable while keeping sensitive information under the user’s control?',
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
    artwork: 'memory',
  },
  {
    slug: 'google-health-mcp',
    number: '03',
    name: 'Google Health MCP',
    field: 'API infrastructure · MCP · OAuth',
    title: 'A protocol boundary for sensitive personal health data.',
    summary:
      'An integration experiment that connects a Model Context Protocol client to OAuth-protected health data operations.',
    question:
      'How should a tool layer describe access to personal health data while keeping consent and authentication visible in the architecture?',
    approach: [
      'Separate local stdio use from an authenticated Cloudflare Worker path.',
      'Use OAuth state, nonce and PKCE handling alongside typed health tools.',
      'Keep the portfolio story about protocol and access boundaries; do not expose personal records.',
    ],
    evidence:
      'The public repository documents local stdio and authenticated Worker implementation paths, including OAuth handling and typed operations.',
    limitation:
      'A deployed public Worker and a public service release were not verified. The existence of an implementation path is not evidence that a service is live.',
    technologies: ['TypeScript', 'MCP', 'OAuth PKCE', 'Cloudflare Workers'],
    href: 'https://github.com/priyanshuchawda/google-health-mcp',
    artwork: 'protocol',
  },
  {
    slug: 'codeaudit',
    number: '04',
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
      'Its analysis is heuristic and does not constitute comprehensive static application security testing or a security guarantee.',
    technologies: ['TypeScript', 'MCP', 'Zod', 'Node.js'],
    href: 'https://github.com/priyanshuchawda/codeaudit',
    artwork: 'audit',
  },
  {
    slug: 'saafsky',
    number: '05',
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
    artwork: 'environment',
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
    artwork: 'assistant',
  },
]);

export function getPortfolioStudy(slug: string) {
  return projectStudies.find((study) => study.slug === slug);
}
