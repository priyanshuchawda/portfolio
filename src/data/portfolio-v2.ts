export interface PortfolioProject {
  number: string;
  name: string;
  field: string;
  description: string;
  proof: string;
  href: string;
  sourceUrl?: string;
  linkLabel: string;
  artwork:
    | 'recorder'
    | 'memory'
    | 'protocol'
    | 'audit'
    | 'environment'
    | 'assistant';
}

export const portfolioProjects: PortfolioProject[] = [
  {
    number: '01',
    name: 'Screen Recorder',
    field: 'Native systems · Windows',
    description:
      'A native capture and recording pipeline built around Windows Graphics Capture, D3D11, Media Foundation and WASAPI.',
    proof:
      'One repository-reported five-minute 1080p60 run averaged about 39.5 FPS. Sustained 60 FPS and battery efficiency are not established.',
    href: '/projects/screen-recorder',
    linkLabel: 'Read the engineering story',
    artwork: 'recorder',
  },
  {
    number: '02',
    name: 'Retenqo',
    field: 'Android · Local-first software',
    description:
      'A personal memory and follow-through app exploring permission-scoped capture, encrypted storage and optional on-device inference.',
    proof:
      'The public v0.1.4 release notes report 114 JVM tests and six Android instrumentation tests; those checks were not rerun in this portfolio workspace.',
    href: '/projects/retenqo',
    sourceUrl: 'https://github.com/priyanshuchawda/retenqo',
    linkLabel: 'Read the case study',
    artwork: 'memory',
  },
  {
    number: '03',
    name: 'Google Health MCP',
    field: 'API infrastructure · MCP',
    description:
      'An exploration of OAuth-protected health data access through a Model Context Protocol server, with local and Worker paths.',
    proof:
      'The repository documents local stdio and authenticated Worker implementations. A deployed public Worker has not been verified.',
    href: '/projects/google-health-mcp',
    sourceUrl: 'https://github.com/priyanshuchawda/google-health-mcp',
    linkLabel: 'Read the case study',
    artwork: 'protocol',
  },
  {
    number: '04',
    name: 'CodeAudit',
    field: 'Developer infrastructure · Open source',
    description:
      'A read-only MCP code-review helper focused on workspace boundaries, typed inputs and carefully constrained process execution.',
    proof:
      'Public releases are available. Its heuristic findings are a review aid, not a comprehensive security analysis.',
    href: '/projects/codeaudit',
    sourceUrl: 'https://github.com/priyanshuchawda/codeaudit',
    linkLabel: 'Read the case study',
    artwork: 'audit',
  },
  {
    number: '05',
    name: 'SaafSky',
    field: 'Product engineering · Air quality',
    description:
      'A bilingual air-quality product exploring location-aware context, daily guidance and indoor or commute views.',
    proof:
      'Repository documentation describes AQI as an estimate and AI explanations as advisory, not medical guidance. Its reported test totals were not rerun here.',
    href: '/projects/saafsky',
    sourceUrl: 'https://github.com/priyanshuchawda/saafsky',
    linkLabel: 'Read the case study',
    artwork: 'environment',
  },
  {
    number: '06',
    name: 'GemmaControl',
    field: 'Android · On-device proposals',
    description:
      'An Android notification inbox experiment where a small on-device model can suggest actions that remain behind explicit user confirmation.',
    proof:
      'Public releases exist; device coverage is limited and model downloads use the network. The project is distinct from Retenqo’s memory and follow-through approach.',
    href: '/projects/gemma-control',
    sourceUrl: 'https://github.com/priyanshuchawda/gemma_control',
    linkLabel: 'Read the case study',
    artwork: 'assistant',
  },
];
