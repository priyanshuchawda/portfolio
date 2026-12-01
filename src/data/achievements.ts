export const projectMilestones = [
  {
    title: 'ScreenRecorder release and performance work',
    category: 'Native systems',
    summary:
      'The public repository documents a five-minute 1080p60 recording run and a release test suite. The result is scoped to that run; sustained 60 FPS and battery reliability are not established.',
    href: 'https://github.com/priyanshuchawda/screen-recorder',
    label: 'Review the evidence',
  },
  {
    title: 'Retenqo v0.1.4 Android release',
    category: 'Android',
    summary:
      'The release notes report JVM and instrumentation tests plus an Android 16 upgrade check on one device. The portfolio has not rerun those checks.',
    href: 'https://github.com/priyanshuchawda/retenqo/releases/tag/v0.1.4',
    label: 'View release notes',
  },
  {
    title: 'CodeAudit public releases',
    category: 'Developer tools',
    summary:
      'The public repository includes releases for a read-only MCP code-audit tool. Heuristic findings are not a substitute for a full security review.',
    href: 'https://github.com/priyanshuchawda/codeaudit/releases',
    label: 'View releases',
  },
] as const;
